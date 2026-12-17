// ============================================================
// 👁️ Consistency suite — CodePreview (amber phosphor monitor)
// Tests CP-CORE (pure functions of the "imaginary server"),
// the jsdom boot, the EN-original i18n (pt-BR as an option,
// zero Portuguese in EN mode) and ARMORS the anti-vibe rules.
// ============================================================
const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const pv1 = fs.readFileSync(path.join(root, 'p', 'v1', 'index.html'), 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n;\n');
const htmlNoScript = html.replace(/<script[\s\S]*?<\/script>/g, '<script src="stub"></script>');

let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ FAILED: ' + name); }
}

function load(url, preset) {
  const dom = new JSDOM(htmlNoScript, { url: url || 'https://lucsdevgg.github.io/codepreview/', runScripts: 'outside-only' });
  if (preset) for (const [k, v] of Object.entries(preset)) dom.window.localStorage.setItem(k, v);
  dom.window.eval(script + '\n;globalThis.CP = CP;');
  return dom;
}

// fake file with a controlled size
function fileOf(bytes) { return { size: bytes }; }

(async () => {
  console.log('— 🧠 CP-CORE: mime, skip, url —');
  {
    const w = load().window, CP = w.CP;
    ok(CP.mime('a.CSS') === 'text/css; charset=utf-8', 'mime: case-insensitive');
    ok(CP.mime('photo.JPEG').startsWith('image/jpeg') && CP.mime('v.webm') === 'video/webm', 'mime: images and video');
    ok(CP.mime('font.woff2') === 'font/woff2' && CP.mime('app.wasm') === 'application/wasm', 'mime: fonts and wasm');
    ok(CP.mime('noext') === 'application/octet-stream', 'mime: unknown extension → octet-stream');
    ok(CP.skip('node_modules/react/index.js') && CP.skip('.git/config'), 'skip: node_modules and .git');
    ok(!CP.skip('my project/js/app.js'), 'skip: a normal folder passes');
    ok(CP.url('css/style.css').includes('p/v1/css/style.css'), 'url: path under the internal server');
    ok(CP.url('img/my photo.png').includes('img/my%20photo.png'), 'url: encodeURIComponent per segment');
  }

  console.log('— 📂 CP-CORE: index and load plan —');
  {
    const w = load().window, CP = w.CP;
    ok(CP.pickIndex([{ path: 'app.html' }, { path: 'index.html' }]) === 'index.html', 'index: root index.html wins');
    ok(CP.pickIndex([{ path: 'dist/index.html' }, { path: 'a/b/index.html' }, { path: 'x.html' }]) === 'dist/index.html', 'index: shallowest sub-index wins');
    ok(CP.pickIndex([{ path: 'z.html' }, { path: 'a.html' }]) === 'z.html', 'index: no index → first .html in the list');
    ok(CP.pickIndex([{ path: 'readme.txt' }]) === undefined, 'index: no html at all → undefined');
    const good = CP.plan([{ path: 'index.html', file: fileOf(100) }, { path: 'css/a.css', file: fileOf(200) }]);
    ok(good.ok && good.list.length === 2 && good.total === 300 && good.index === 'index.html', 'plan: ok project with index');
    const huge = CP.plan([{ path: 'index.html', file: fileOf(9 * 1024 * 1024) }]);
    ok(!huge.ok && huge.list.length === 0 && huge.errors[0].includes('8 MB'), 'plan: file >8 MB is rejected');
    const six = () => fileOf(6 * 1024 * 1024);
    const overflow = CP.plan([
      { path: 'index.html', file: six() }, { path: 'a.js', file: six() },
      { path: 'b.js', file: six() }, { path: 'c.js', file: six() },
      { path: 'd.js', file: six() }, { path: 'e.js', file: six() },
      { path: 'f.js', file: six() }
    ]);
    ok(overflow.ok && overflow.list.length === 6 && overflow.errors[0].includes('40 MB'), 'plan: what fits loads (6×6MB), the 7th busts the 40 MB and is reported');
    const txtOnly = CP.plan([{ path: 'readme.txt', file: fileOf(10) }]);
    ok(!txtOnly.ok, 'plan: no .html at all → ok:false');
    const empty = CP.plan([]);
    ok(!empty.ok && empty.index === undefined, 'plan: empty list → ok:false');
  }

  console.log('— 🧩 APP: path base and boot —');
  {
    const w = load('https://lucsdevgg.github.io/codepreview/').window, CP = w.CP;
    ok(CP.BASE() === '/codepreview/', 'BASE: pathname minus the file');
    ok(CP.PROOT() === '/codepreview/p/v1/', 'PROOT: base + p/v1/');
    const w2 = load('http://localhost:8097/').window, CP2 = w2.CP;
    ok(CP2.BASE() === '/' && CP2.PROOT() === '/p/v1/', 'BASE/PROOT also work at the root (localhost)');
    const d2 = w2.document;
    ok(d2.getElementById('ed') && d2.getElementById('b-view'), 'app mounts editor and View button');
    ok(d2.getElementById('frame').getAttribute('sandbox').includes('allow-scripts'), 'iframe runs sandboxed');
    const srcApp = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    ok(d2.getElementById('b-edit') && /b-edit'\)\.onclick=showEditor/.test(srcApp), '✏️ Edit exists and calls showEditor (README promise)');
    ok(d2.getElementById('b-edit').closest('header') !== null, 'Edit lives in the header, next to 🗑️ Clear');
    ok(d2.getElementById('b-edit').hidden === true, 'Edit starts hidden (only shows with a site open)');
    ok(!srcApp.includes('#pbar') && d2.getElementById('frame') && srcApp.indexOf('<iframe') > srcApp.indexOf('#vsite{position:fixed;inset:0;top:61px'), 'preview with no extra bar — fullscreen iframe under the header');
    ok(/showSite\(txt\)\{\s*\$\('#ved'\)\.hidden=true;\$\('#vsite'\)\.hidden=false;\$\('#b-edit'\)\.hidden=false;/.test(srcApp) && /showEditor\(\)\{\$\('#ved'\)\.hidden=false;\$\('#vsite'\)\.hidden=true;\$\('#b-edit'\)\.hidden=true;\}/.test(srcApp), 'showSite shows / showEditor hides Edit');
    ok(/removeAttribute\('srcdoc'\)[\s\S]{0,40}f\.srcdoc=txt/.test(srcApp), 'showSite removes srcdoc before setting → guaranteed reload on re-view');
  }

  console.log('— 🌐 i18n: EN original, pt-BR option —');
  {
    const d = load().window.document;
    ok(d.documentElement.lang === 'en', 'default html lang is en');
    ok(d.title === 'CodePreview — paste the HTML, see the site (or load the folder)', 'default title in English');
    ok(d.querySelector('meta[property="og:url"]').getAttribute('content') === 'https://lucsdevgg.github.io/codepreview/', 'og:url points at lucsdevgg');
    ok(d.querySelector('link[rel="canonical"]').getAttribute('href') === 'https://lucsdevgg.github.io/codepreview/', 'canonical points at lucsdevgg');
    ok(!html.includes('lucasgabrieldevgg') && !pv1.includes('lucasgabrieldevgg') && !sw.includes('lucasgabrieldevgg'), 'no old username anywhere in the app');
    const picker = d.getElementById('b-lang');
    ok(picker && picker.closest('header') !== null, 'language picker button lives in the header');
    ok(picker.textContent.includes('EN'), 'picker shows EN by default');
    // zero Portuguese in EN mode: visible text + title + placeholder + aria
    const visible = (d.body.textContent + ' ' + d.title + ' ' + d.getElementById('ed').placeholder +
      ' ' + d.getElementById('h1').getAttribute('aria-label') + ' ' + d.body.dataset.dropLabel).toLowerCase();
    const ptWords = ['cole', 'veja', 'carregue', 'carregar', 'pasta', 'limpar', 'editar', 'nada carregado',
      'seu html', 'dica', 'arraste', 'também', 'salva sozinho', 'navegador', 'índice', 'pula', 'arquivos',
      'solte', 'inteiro aqui', 'projeto', 'tem certeza', 'clique de novo'];
    const leaked = ptWords.filter(w => visible.includes(w));
    ok(leaked.length === 0, 'zero Portuguese visible in EN mode' + (leaked.length ? ' (leaked: ' + leaked.join(', ') + ')' : ''));
    ok(d.getElementById('b-clear').textContent.includes('Clear site'), 'EN clear button label');
    ok(d.getElementById('st').textContent === 'nothing loaded', 'EN empty status');

    // toggle to pt-BR: everything flips and the choice persists
    const w = load().window, d2 = w.document;
    d2.getElementById('b-lang').click();
    ok(d2.documentElement.lang === 'pt-BR', 'picker switches html lang to pt-BR');
    ok(w.localStorage.getItem('codepreview-lang') === 'pt-BR', 'choice persists in codepreview-lang');
    ok(d2.title.includes('cole o HTML'), 'pt-BR title');
    ok(d2.getElementById('b-clear').textContent.includes('Limpar site'), 'pt-BR clear button label');
    ok(d2.getElementById('h1').getAttribute('aria-label') === 'Cole o HTML, veja o site.', 'pt-BR h1 aria-label');
    ok(d2.getElementById('st').textContent === 'nada carregado', 'pt-BR empty status');
    ok(d2.querySelector('meta[property="og:locale"]').getAttribute('content') === 'pt_BR', 'pt-BR og:locale');
    d2.getElementById('b-lang').click();
    ok(d2.documentElement.lang === 'en' && w.localStorage.getItem('codepreview-lang') === 'en', 'picker switches back to EN and persists');

    // stored pt-BR boots in pt-BR
    const d3 = load(null, { 'codepreview-lang': 'pt-BR' }).window.document;
    ok(d3.documentElement.lang === 'pt-BR' && d3.getElementById('b-view').textContent.includes('Ver site'), 'stored pt-BR boots in pt-BR');
    // unknown stored value falls back to EN
    const d4 = load(null, { 'codepreview-lang': 'fr' }).window.document;
    ok(d4.documentElement.lang === 'en', 'unknown stored language falls back to EN');
  }

  console.log('— 💾 preserved project data keys —');
  {
    ok(html.includes("'cp_mode'") && html.includes("'cp_html'") && html.includes("'cp_files'"), 'cp_mode/cp_html/cp_files keys preserved');
    ok(html.includes("const CACHE='cp-v1'") && sw.includes("const CACHE = 'cp-v1'"), 'cp-v1 cache name preserved in app and sw');
    // a project saved before the i18n change still restores (paste mode)
    const w = load(null, { cp_mode: 'paste', cp_html: '<h1>saved before</h1>' }).window;
    const d = w.document;
    ok(d.getElementById('vsite').hidden === false && d.getElementById('frame').srcdoc === '<h1>saved before</h1>', 'saved paste project restores into the preview');
    ok(d.getElementById('st').textContent.includes('saved in your browser'), 'restored status speaks EN by default');
    // switching language never touches project data
    d.getElementById('b-lang').click();
    ok(w.localStorage.getItem('cp_mode') === 'paste' && w.localStorage.getItem('cp_html') === '<h1>saved before</h1>', 'language switch leaves project data untouched');
    ok(d.getElementById('st').textContent.includes('salvo no navegador'), 'restored status follows the language');
  }

  console.log('— 🔥 NO AI LOOK (3 files) —');
  {
    ok(/fonts.googleapis.com\/css2\?family=JetBrains\+Mono/.test(html) && /'JetBrains Mono'/.test(html), 'JetBrains Mono end to end');
    ok(!/font-family:[^;}]*Inter/i.test(html), 'zero Inter in the typography');
    ok(!/(?<!repeating-)linear-gradient/.test(html), 'index: zero gradient transitions');
    ok(!/linear-gradient/.test(pv1) && !/linear-gradient/.test(sw), 'helper page and sw: zero gradients');
    ok((html.match(/repeating-linear-gradient/g) || []).length === 1, 'exactly 1 texture (CRT scanline)');
    ok(!/animation:[^;]*infinite/.test(html), 'zero infinite pulse (armed is solid)');
    ok(!/#f5b73d|#ff8a3d/.test(pv1 + sw), 'helper page/sw without the old gradient colors');
    ok(/#ffb02e/.test(html) && /prefers-reduced-motion/.test(html), 'P3 amber in place + reduced-motion');
    ok(/rel="icon"/.test(html), 'favicon present');
    ok(!/ghp_[A-Za-z0-9]{20,}|sk-or-v1-|sk-ant-|vcp_[A-Za-z0-9]{20,}/.test(html + sw + pv1), 'zero real secrets');
    ok(fs.existsSync(path.join(root, 'LICENSE')), 'MIT LICENSE present');
    ok(/name: Deploy to GitHub Pages/.test(fs.readFileSync(path.join(root, '.github/workflows/deploy.yml'), 'utf8')), 'deploy workflow preserved');
  }

  ok(html.includes('::selection{background:rgba(255,176,46,.35)'), 'floor: amber selection');
  ok(html.includes(':focus-visible{outline:2px solid var(--amber)'), 'floor: visible focus');
  ok(html.includes('scrollbar-color:var(--line)'), 'floor: themed scrollbar');
  ok(html.includes('::placeholder{color:var(--muted)'), 'floor: readable placeholders');
  ok(html.includes('<meta name="description"'), 'floor: meta description');
  console.log(`\n═══ RESULT: ${pass} ✓ · ${fail} ✗ ═══`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH:', e); process.exit(1); });
