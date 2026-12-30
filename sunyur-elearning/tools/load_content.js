// Load the content chunks (src/content/*.js) into a sandbox and return SY. Used by analysis/audio tools.
const fs = require('fs'), path = require('path'), vm = require('vm');
function loadSY(files) {
  const dir = path.join(__dirname, '..', 'src', 'content');
  const list = files || fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
  const sandbox = { window: {}, console };
  sandbox.window = sandbox; vm.createContext(sandbox);
  // the content files are concatenated inside one IIFE in the page; evaluate them as one script
  const src = list.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('');
  vm.runInContext(src, sandbox, { filename: 'content.js' });
  return sandbox.SY;
}
module.exports = { loadSY };
if (require.main === module) {
  const SY = loadSY();
  console.log(Object.keys(SY));
}
