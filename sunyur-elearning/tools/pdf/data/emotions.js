/* "Feelings in colour": 40 emotion words for Murphy (university student, B2-C1 vocabulary, plain-English meanings).
   Each word has: a sound guide (syllables split by "·", the strongly stressed syllable in CAPITALS), American IPA, a short
   meaning, and three colours that could plausibly match the feeling. The order of the three swatches is shuffled per word in
   build_emotions.js so the "usual" colour does not always sit in the same place. There is no single right colour. */
const colours = {
  'red': '#E5383B', 'orange': '#FF8A00', 'yellow': '#FFC914', 'green': '#2DB36B',
  'turquoise': '#12B8A2', 'light blue': '#7CC6FE', 'blue': '#2F6BFF', 'navy': '#1D2B64',
  'purple': '#7B3FBF', 'lilac': '#C4A8F0', 'pink': '#FF7EB6', 'peach': '#FFB58A',
  'brown': '#8B5E3C', 'grey': '#8E949E', 'black': '#1A1A1F', 'white': '#FFFFFF'
};

/* [word, sound guide, IPA, meaning, [three colours]]
   families: 1-8 joy and excitement · 9-16 calm and gentle · 17-22 anger and irritation · 23-28 fear and worry ·
             29-35 sadness and regret · 36-40 mixed and social feelings */
const words = [
  ['elated', 'ih·LAY·tid', '/ɪˈleɪtɪd/', 'extremely happy and excited, usually after good news', ['yellow', 'orange', 'pink']],
  ['euphoric', 'yoo·FOR·ik', '/juːˈfɔːrɪk/', 'feeling intense happiness, almost too good to be real', ['pink', 'orange', 'purple']],
  ['exhilarated', 'ig·ZIL·uh·ray·tid', '/ɪɡˈzɪləreɪtɪd/', 'very excited and full of energy after something thrilling', ['red', 'turquoise', 'orange']],
  ['jubilant', 'JOO·bih·lunt', '/ˈdʒuːbɪlənt/', 'full of joy because of a great success or victory', ['yellow', 'red', 'green']],
  ['exuberant', 'ig·ZOO·buh·runt', '/ɪɡˈzuːbərənt/', 'full of lively, cheerful energy that you cannot hide', ['orange', 'pink', 'green']],
  ['enthralled', 'in·THRAWLD', '/ɪnˈθrɔːld/', 'so interested that you give it all your attention', ['purple', 'navy', 'turquoise']],
  ['triumphant', 'try·UM·funt', '/traɪˈʌmfənt/', 'joyful and proud because you have won or succeeded', ['red', 'purple', 'yellow']],
  ['fulfilled', 'ful·FILD', '/fʊlˈfɪld/', 'happy and satisfied because you are doing something meaningful', ['green', 'yellow', 'peach']],

  ['serene', 'suh·REEN', '/səˈriːn/', 'calm, peaceful and not troubled by anything', ['light blue', 'lilac', 'white']],
  ['tranquil', 'TRANG·kwil', '/ˈtræŋkwɪl/', 'quiet and peaceful, without noise or worry', ['turquoise', 'green', 'light blue']],
  ['composed', 'kum·POHZD', '/kəmˈpoʊzd/', 'calm and in control of your feelings', ['navy', 'grey', 'blue']],
  ['nonchalant', 'non·shuh·LAHNT', '/ˌnɑːnʃəˈlɑːnt/', 'relaxed and showing no worry, as if nothing matters', ['grey', 'peach', 'turquoise']],
  ['reassured', 'ree·uh·SHOORD', '/ˌriːəˈʃʊrd/', 'less worried because someone told you it is OK', ['green', 'light blue', 'peach']],
  ['nostalgic', 'nuh·STAL·jik', '/nəˈstældʒɪk/', 'warm, slightly sad feelings about happy times in the past', ['brown', 'peach', 'lilac']],
  ['sentimental', 'sen·tih·MEN·tul', '/ˌsentɪˈmentəl/', 'influenced by tender feelings and memories, not by logic', ['pink', 'peach', 'brown']],
  ['optimistic', 'op·tih·MIS·tik', '/ˌɑːptɪˈmɪstɪk/', 'expecting that good things will happen in the future', ['yellow', 'orange', 'light blue']],

  ['indignant', 'in·DIG·nunt', '/ɪnˈdɪɡnənt/', 'angry because something seems unfair or wrong', ['red', 'purple', 'orange']],
  ['exasperated', 'ig·ZAS·puh·ray·tid', '/ɪɡˈzæspəreɪtɪd/', 'very annoyed because something keeps happening', ['orange', 'red', 'grey']],
  ['resentful', 'rih·ZENT·ful', '/rɪˈzentfəl/', 'angry and bitter because you were treated unfairly', ['black', 'green', 'brown']],
  ['livid', 'LIV·id', '/ˈlɪvɪd/', 'extremely angry, almost out of control', ['purple', 'red', 'navy']],
  ['irritable', 'IR·ih·tuh·bul', '/ˈɪrɪtəbəl/', 'easily annoyed; in a bad mood for small reasons', ['orange', 'yellow', 'grey']],
  ['defiant', 'dih·FY·unt', '/dɪˈfaɪənt/', 'openly refusing to obey or to accept authority', ['black', 'red', 'navy']],

  ['apprehensive', 'ap·rih·HEN·siv', '/ˌæprɪˈhensɪv/', 'worried that something bad may happen', ['grey', 'yellow', 'navy']],
  ['uneasy', 'un·EE·zee', '/ʌnˈiːzi/', 'a little worried or uncomfortable, without a clear reason', ['grey', 'yellow', 'brown']],
  ['agitated', 'AJ·ih·tay·tid', '/ˈædʒɪteɪtɪd/', 'nervous and unable to stay calm or still', ['orange', 'red', 'yellow']],
  ['petrified', 'PET·rih·fyd', '/ˈpetrɪfaɪd/', 'so afraid that you cannot move or think', ['white', 'grey', 'black']],
  ['intimidated', 'in·TIM·ih·day·tid', '/ɪnˈtɪmɪdeɪtɪd/', 'made to feel afraid or less confident by someone', ['navy', 'grey', 'black']],
  ['vulnerable', 'VUL·nuh·ruh·bul', '/ˈvʌlnərəbəl/', 'easily hurt, emotionally or physically', ['pink', 'white', 'light blue']],

  ['melancholy', 'MEL·un·kol·ee', '/ˈmelənkɑːli/', 'a deep, quiet sadness, often without a clear reason', ['blue', 'navy', 'lilac']],
  ['despondent', 'dih·SPON·dunt', '/dɪˈspɑːndənt/', 'very sad because you have lost hope', ['grey', 'brown', 'navy']],
  ['dejected', 'dih·JEK·tid', '/dɪˈdʒektɪd/', 'sad and disappointed after a failure', ['grey', 'blue', 'brown']],
  ['forlorn', 'fer·LORN', '/fərˈlɔːrn/', 'sad and lonely, as if everyone has forgotten you', ['light blue', 'grey', 'navy']],
  ['wistful', 'WIST·ful', '/ˈwɪstfəl/', 'sadly longing for something in the past', ['lilac', 'light blue', 'peach']],
  ['apathetic', 'ap·uh·THET·ik', '/ˌæpəˈθetɪk/', 'showing no interest, energy or feeling', ['grey', 'white', 'brown']],
  ['remorseful', 'rih·MORS·ful', '/rɪˈmɔːrsfəl/', 'feeling deep regret for something wrong you did', ['brown', 'navy', 'black']],

  ['mortified', 'MOR·tih·fyd', '/ˈmɔːrtɪfaɪd/', 'so embarrassed that you want to disappear', ['red', 'pink', 'purple']],
  ['self-conscious', 'self·KON·shus', '/ˌself ˈkɑːnʃəs/', 'nervous because you think people are watching you', ['pink', 'lilac', 'peach']],
  ['bewildered', 'bih·WIL·derd', '/bɪˈwɪldərd/', 'very confused because you do not understand', ['purple', 'yellow', 'grey']],
  ['intrigued', 'in·TREEGD', '/ɪnˈtriːɡd/', 'very interested and wanting to know more', ['turquoise', 'purple', 'orange']],
  ['ambivalent', 'am·BIV·uh·lunt', '/æmˈbɪvələnt/', 'having two opposite feelings at the same time', ['grey', 'purple', 'orange']]
];

module.exports = { colours, words };
