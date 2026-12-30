/* Photo credits for Weeks 5–12 (Unsplash). key -> photographer */
Object.assign(SY.photos, {
  palette: 'arpan dutta', wheel: 'Andy Brown', mural: 'Mateo Krossler',
  starfish: 'Heidi Bruce', clothes: 'Margo Evardson', sneakers: 'Ryan Plomp',
  mixing: 'Mike Petrucci', langkawi: 'Simon Wiedensohler', skybridge: 'Alakam Travel & Tourism',
  petronas: 'Ismail Bashiri', tourists: 'Z', beach: 'Simon Spring',
  nest: 'Landon Martin', hive: 'Simon Kadula', orangutan: 'Smithsonian',
  den: 'Foto Micha', web: 'Gatis Vilaks', owl: 'Erik Karits',
  reserve: 'Andrea Huls Pareja', writing: 'Kelly Sikkema', sleep: 'Raghavendra Mithare',
  fruit: 'Jannis Brandt', desk: 'Vooglam Eyewear', spring: 'Arno Smit',
  summer: 'Leafar Perez', autumn: 'Daniil Silantev', winter: 'Antonia Glaskova',
  apple: 'Bozhin Karaivanov', monsoon: 'Jay Shah', umbrella: 'guy stevens',
  tickets: 'Andri Aeschlimann', tentnight: 'Ingo Ellerbusch', numbers: 'Aaron Lefler',
  crowd: 'Yvette de Wit', infographic: 'Luke Chesser', market: 'Alexander Kaufmann',
  soup: 'Kratky Jaromir', sharing: 'Stefan Vladimirov', farmer: 'Daniel Klein',
  hat: 'Stephen Hocking', storybook: 'Annie Spratt', campfire: 'Melody Ayres-Griffiths',
  wishlist: 'Glenn Carstens-Peters', road: 'Diego Jimenez', compass: 'Denise Jans',
  applause: 'Hayley Murray', sunrise: 'Tadej Skofic', team: 'Vitaly Gariev'
});

/* Image block helper for Weeks 5–12: adds the Unsplash credit line from SY.photos automatically. */
const IMG = (src, cap, pos, extra) => Object.assign({ b: 'img', src, cap: cap + ' Photo: ' + (SY.photos[src] || '?') + ' / Unsplash', pos: pos || 'center' }, extra);
