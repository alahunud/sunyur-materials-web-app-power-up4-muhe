#!/usr/bin/env python3
"""Offline TTS for the e-Learning app (Kokoro, 24 kHz mono -> mp3).
Voices (matched to the published audio): f = af_heart, f2 = af_bella, m = 0.65 am_michael + 0.35 am_onyx,
m2 = am_michael, m3 = am_fenrir.  Passages: .f = af_heart, .m = male blend.
usage:  python3 tools/tts.py long work/audio/todo.json work/audio/out          # dialogues and reading texts
        python3 tools/tts.py sprites work/audio/todo.json work/audio/out s9    # short lines; s9 = the next free batch number
        python3 tools/tts.py calib                                             # reference items for comparison
Needs  pip install kokoro-onnx numpy , ffmpeg, and the model files kokoro-v1.0.onnx and voices-v1.0.bin in work/tts/.
"""
import sys, os, re, json, subprocess, time
import numpy as np
from kokoro_onnx import Kokoro

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.join(HERE, '..', 'work', 'tts', 'kokoro-v1.0.onnx')
VOICES = os.path.join(HERE, '..', 'work', 'tts', 'voices-v1.0.bin')
SR = 24000
P = dict(speed_passage_f=0.765, speed_passage_m=0.785, speed_dialogue=0.92, speed_sprite=0.80, gap_sent=0.55, gap_para=0.8,
         gap_line=0.57, lead=0.27, tail=0.7, sprite_gap=0.35, sprite_pad=0.28)
P.update(json.loads(os.environ.get('TTS_P', '{}')))

_k = None
def kokoro():
    global _k
    if _k is None:
        _k = Kokoro(MODEL, VOICES)
    return _k

def voice(code):
    k = kokoro()
    if code == 'f': return 'af_heart'
    if code == 'f2': return 'af_bella'
    if code == 'm2': return 'am_michael'
    if code == 'm3': return 'am_fenrir'
    if code == 'm':
        a = k.get_voice_style('am_michael'); b = k.get_voice_style('am_onyx')
        return (0.65 * a + 0.35 * b).astype(np.float32)
    raise ValueError(code)

_vcache = {}
def vget(code):
    if code not in _vcache: _vcache[code] = voice(code)
    return _vcache[code]

def split_sent(text):
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z"\'“‘(])', text.strip())
    return [p for p in parts if p.strip()]

def tts(text, code, speed):
    t = text.replace('…', '...').replace('’', "'").replace('“', '"').replace('”', '"')
    samples, sr = kokoro().create(t, voice=vget(code), speed=speed, lang='en-gb' if False else 'en-us')
    assert sr == SR
    return samples.astype(np.float32)

def silence(sec): return np.zeros(int(sec * SR), dtype=np.float32)

def trim(x, th=0.004):
    idx = np.where(np.abs(x) > th)[0]
    return x[idx[0]:idx[-1] + 1] if len(idx) else x

def speak_block(text, code, speed, gap):
    out = []
    for i, s in enumerate(split_sent(text)):
        if i: out.append(silence(gap))
        out.append(trim(tts(s, code, speed)))
    return np.concatenate(out) if out else silence(0.1)

def passage_audio(paras, code):
    out = [silence(P['lead'])]
    for i, p in enumerate(paras):
        if i: out.append(silence(P['gap_para']))
        out.append(speak_block(p, code, P['speed_passage_f' if code == 'f' else 'speed_passage_m'], P['gap_sent']))
    out.append(silence(P['tail']))
    return np.concatenate(out)

def dialogue_audio(d):
    out = [silence(P['lead'])]
    for i, (who, line) in enumerate(d['lines']):
        if i: out.append(silence(P['gap_line']))
        out.append(speak_block(line, d['cast'][who][1], P['speed_dialogue'], P['gap_sent']))
    out.append(silence(P['tail']))
    return np.concatenate(out)

def to_mp3(x, path, kbps):
    x = np.clip(x, -1, 1)
    pcm = (x * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame', '-b:a', f'{kbps}k', path], input=pcm, check=True)

def sprite_files(items, code, speed, prefix, outdir, kbps=48, max_sec=170):
    """Concatenate short utterances into a few files; returns (files, map)."""
    files, mp = [], {}
    cur, t, fi = [], 0.0, 0
    def flush():
        nonlocal cur, t, fi
        if not cur: return
        name = f'{prefix}_{fi:02d}.{"f" if code == "f" else "m"}.mp3'
        to_mp3(np.concatenate(cur), os.path.join(outdir, name), kbps)
        files.append(name); fi += 1; cur = []; t = 0.0
    for it in items:
        x = trim(tts(it['text'], code, speed))
        dur = len(x) / SR
        if t + dur > max_sec: flush()
        start = t + 0.03
        cur.append(silence(0.03)); cur.append(x); cur.append(silence(P['sprite_gap']))
        mp[it['key']] = [len(files), round(start, 3), round(dur + P['sprite_pad'], 3)]
        t += 0.03 + dur + P['sprite_gap']
    flush()
    return files, mp

def dur_of(x): return round(len(x) / SR, 1)

def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'calib':
        ref = json.load(open(os.path.join(HERE, '..', 'work', 'audio', 'calib.json')))
        outdir = os.path.join(HERE, '..', 'work', 'audio', 'calib'); os.makedirs(outdir, exist_ok=True)
        for item in ref:
            t0 = time.time()
            if item['kind'] == 'd': x = dialogue_audio(item['d'])
            else: x = passage_audio(item['paras'], item['code'])
            print(item['name'], 'ours', dur_of(x), 'ref', item['ref'], f'({time.time()-t0:.0f}s synth)', flush=True)
            to_mp3(x, os.path.join(outdir, item['name'] + '.mp3'), 56)
    elif cmd == 'long':          # dialogues + passages
        todo = json.load(open(sys.argv[2])); outdir = sys.argv[3]; os.makedirs(outdir, exist_ok=True)
        jpath = os.path.join(outdir, 'long.json')
        dur = json.load(open(jpath)) if os.path.exists(jpath) else {}
        for d in todo['dialogues']:
            name = 'd_' + d['id']
            if name in dur and os.path.exists(os.path.join(outdir, name + '.mp3')): continue
            t0 = time.time(); x = dialogue_audio(d); to_mp3(x, os.path.join(outdir, name + '.mp3'), 56)
            dur[name] = dur_of(x); json.dump(dur, open(jpath, 'w')); log(name, dur[name], f'{time.time()-t0:.0f}s')
        for p in todo['passages']:
            for code in ('f', 'm'):
                name = f"p_{p['id']}.{code}"
                if name in dur and os.path.exists(os.path.join(outdir, name + '.mp3')): continue
                t0 = time.time(); x = passage_audio(p['paras'], code); to_mp3(x, os.path.join(outdir, name + '.mp3'), 56)
                dur[name] = dur_of(x); json.dump(dur, open(jpath, 'w')); log(name, dur[name], f'{time.time()-t0:.0f}s')
        log('LONG DONE', len(dur))
    elif cmd == 'sprites':       # sprites <todo.json> <outdir> <prefix>
        todo = json.load(open(sys.argv[2])); outdir = sys.argv[3]; prefix = sys.argv[4]; os.makedirs(outdir, exist_ok=True)
        res = {}
        for code in ('f', 'm'):
            t0 = time.time(); files, mp = sprite_files(todo['sprites'], code, P['speed_sprite'], prefix, outdir)
            res[code] = {'files': files, 'map': mp}; log('sprites', code, len(mp), 'items', len(files), 'files', f'{time.time()-t0:.0f}s')
        json.dump(res, open(os.path.join(outdir, prefix + '.json'), 'w'))
        log('SPRITES DONE', prefix)
