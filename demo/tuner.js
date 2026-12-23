/* Review tool only: sliders for the values in motion.config.js. Remove tuner.js and tuner.css in production. */
{
const M = window.MOTION, D = window.MOTION_DEFAULTS, KEY = 'terminum-motion-v1';
try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const k in s) if (k in D && !(k === 'accordionStep' && s[k] === 400) && !(k === 'wordMove' && s[k] === 600)) M[k] = s[k]; /* skip previous defaults */ } catch {}
const groups = {
  'Hero scroll (px)': [['heroHold1', 'Hold on intro', 0, 1500, 50], ['heroMove1', 'Move to ready', 100, 2000, 50], ['heroHold2', 'Hold on ready', 0, 2000, 50], ['heroMove2', 'Move to failed', 100, 2000, 50], ['heroHold3', 'Hold on failed', 0, 2000, 50]],
  'Acceleration': [['heroEase1', 'Move to ready'], ['heroEase2', 'Cards sliding out'], ['navEase', 'Nav link scroll'], ['statementEase', 'Statement fill'], ['smoothing', 'Scroll smoothing (ms)', 0, 400, 10], ['cardStagger', 'Card stagger', 0, .2, .01]],
  'Other scroll (px)': [['statementScroll', 'Statement fill', 200, 3000, 50], ['accordionStep', 'Per accordion item', 150, 1600, 50], ['accordionBuffer', 'Accordion buffer', 0, 400, 10]],
  'Timing (ms)': [['wordHold', 'Headline word stays', 500, 6000, 100], ['wordMove', 'Headline shuffle', 200, 2500, 50], ['wordGlyph', 'Shuffle letter speed', 20, 200, 10], ['accordionDwell', 'Accordion minimum time', 0, 2000, 50], ['introStep', 'Deployment step', 100, 1500, 20], ['flowStep', 'Processing chip', 100, 1500, 20], ['flowStagger', 'Panel stagger', 0, 400, 10], ['flowFade', 'Fade in', 100, 1500, 50], ['countUp', 'Count up', 200, 4000, 100], ['navScroll', 'Nav link scroll', 300, 3000, 100]]
};
const btn = document.createElement('button'), box = document.createElement('aside');
btn.className = 'tuner-btn'; btn.textContent = 'Tune motion'; btn.setAttribute('aria-expanded', 'false'); box.className = 'tuner'; box.hidden = true; box.setAttribute('aria-label', 'Motion settings');
box.innerHTML = '<div class="live"></div>' + Object.entries(groups).map(([g, rows]) => `<h3>${g}</h3>` + rows.map(([k, l, min, max, step]) => min === undefined
  ? `<label>${l}<select id="m-${k}">${Object.keys(window.EASE).map(e => `<option>${e}</option>`).join('')}</select></label>`
  : `<label>${l}<output id="o-${k}"></output><input type="range" id="m-${k}" min="${min}" max="${max}" step="${step}"></label>`).join('')).join('')
  + '<div class="bar"><button id="t-copy">Copy values</button><button id="t-reset">Reset</button><button id="t-replay">Replay intro</button></div>';
document.body.append(box, btn);
const live = box.querySelector('.live'), keys = Object.keys(D), el = k => document.getElementById('m-' + k); let last = {};
const total = () => M.heroHold1 + M.heroMove1 + M.heroHold2 + M.heroMove2 + M.heroHold3;
const paint = () => { live.textContent = `${last.stage || 'Intro'} · ${Math.max(0, Math.min(total(), Math.round(last.y || 0)))} / ${total()}px`; };
const sync = () => { keys.forEach(k => { el(k).value = M[k]; const o = document.getElementById('o-' + k); if (o) o.textContent = M[k]; }); paint(); };
keys.forEach(k => el(k).addEventListener('input', e => { M[k] = typeof D[k] === 'number' ? +e.target.value : e.target.value; try { localStorage.setItem(KEY, JSON.stringify(M)); } catch {} sync(); window.refreshMotion(); }));
btn.addEventListener('click', () => { box.hidden = !box.hidden; btn.textContent = box.hidden ? 'Tune motion' : 'Close'; btn.setAttribute('aria-expanded', String(!box.hidden)); });
box.querySelector('#t-copy').addEventListener('click', () => window.copyText(JSON.stringify(M, null, 2), 'Values copied'));
box.querySelector('#t-reset').addEventListener('click', () => { Object.assign(M, D); try { localStorage.removeItem(KEY); } catch {} sync(); window.refreshMotion(); });
box.querySelector('#t-replay').addEventListener('click', () => window.replayIntro());
addEventListener('heroscroll', e => { last = e.detail; if (!box.hidden) paint(); });
sync(); window.refreshMotion();
}
