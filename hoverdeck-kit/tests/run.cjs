// Runs the kit's own tests side by side.   node tests/run.cjs            all of them
//                                          node tests/run.cjs page pdf   only these
const { spawn } = require('child_process'), os = require('os'), fs = require('fs'), path = require('path'), { serve, KIT } = require('./lib.cjs');
const ALL = ['boards', 'class', 'docs', 'page', 'pdf', 'hosts', 'plans', 'extras', 'phone', 'claude', 'view', 'scroll', 'first', 'touch', 'random'];
(async () => {
  const pick = process.argv.slice(2), list = pick.length ? pick : [...ALL], srv = await serve(KIT), out = fs.mkdtempSync(path.join(os.tmpdir(), 'hoverdeck-')); const t0 = Date.now(), res = [], many = Math.max(1, Math.min(8, Math.ceil(os.cpus().length * 1.5)));
  const one = async () => { for (let n; (n = list.shift());) await new Promise(done => { let log = ''; const s0 = Date.now(), p = spawn(process.execPath, [path.join(__dirname, n + '.cjs')], { env: { ...process.env, HD_URL: srv.url, HD_OUT: out } }), stop = setTimeout(() => { log += '\nTEST CRASH took longer than two minutes'; p.kill('SIGKILL'); }, 120000); p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; }); p.on('close', code => { clearTimeout(stop); fs.writeFileSync(path.join(out, n + '.txt'), log); res.push({ n, code, s: Math.round((Date.now() - s0) / 1000), ok: (log.match(/^ {2}ok /gm) || []).length, bad: log.split('\n').filter(l => /^ {2}FAIL|TEST CRASH|PAGEERR|console\.error/.test(l)) }); done(); }); }); };
  await Promise.all(Array.from({ length: many }, one)); srv.close(); let ok = 0, bad = 0;
  for (const r of res.sort((a, b) => a.n.localeCompare(b.n))) { ok += r.ok; bad += r.bad.length || (r.code ? 1 : 0); console.log(`${r.bad.length || r.code ? 'FAIL' : 'ok  '} ${r.n.padEnd(8)} ${String(r.ok).padStart(3)} checks, ${r.s} s`); r.bad.forEach(l => console.log('     ' + l.trim())); }
  console.log(`\n${ok} checks passed, ${bad} problems, ${((Date.now() - t0) / 1000).toFixed(0)} s. Pictures and logs: ${out}`); process.exit(bad ? 1 : 0);
})();
