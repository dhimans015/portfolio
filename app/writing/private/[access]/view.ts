export const css = String.raw`
:root {
  color-scheme: light dark;
  --paper: #f8f6ef; --surface: #fdfbf5; --ink: #282720; --muted: #625d50;
  --line: #dcd6c8; --quiet-line: #e9e3d8; --accent: #a1432a; --wash: #f0e9dd;
  --checked: #f3eee3;
  --serif: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  --sans: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Consolas, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --paper: #221f19; --surface: #29251e; --ink: #f0eadc; --muted: #c5bbaa;
    --line: #4b4236; --quiet-line: #40372c; --accent: #f39980; --wash: #352b21;
    --checked: #30271d;
  }
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
html { scroll-padding-block-start: 1.5rem; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 16px/1.65 var(--sans); }
a { color: inherit; text-underline-offset: .2em; }
a:hover { color: var(--accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
::selection { background: var(--wash); color: var(--ink); }
button, input { font: inherit; }
button { cursor: pointer; border: 1px solid var(--ink); border-radius: .35rem; padding: .56rem .95rem; background: var(--ink); color: var(--paper); font-size: .88rem; font-weight: 650; }
button:hover { opacity: .86; }
button.secondary { border-color: var(--line); background: transparent; color: var(--ink); }
button.secondary:hover { border-color: var(--ink); opacity: 1; }
.skip { position: absolute; left: 1rem; top: -6rem; padding: .5rem .8rem; background: var(--ink); color: var(--paper); z-index: 1; }
.skip:focus { top: .5rem; color: var(--paper); }
.top, .layout { width: min(100% - clamp(2rem, 8vw, 7rem), 73rem); margin-inline: auto; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; border-bottom: 1px solid var(--line); padding-block: 1.15rem; }
.brand { display: inline-flex; align-items: center; gap: .55rem; text-decoration: none; font-size: .87rem; font-weight: 680; }
.brand span { color: var(--muted); font-weight: 400; }
.hero { display: grid; align-items: end; gap: 1.8rem; padding-block: clamp(2.8rem, 8vw, 6.8rem) clamp(2rem, 5vw, 3.3rem); border-bottom: 1px solid var(--line); }
.eyebrow, .overline { font: 650 .72rem/1.5 var(--mono); letter-spacing: .09em; text-transform: uppercase; }
.eyebrow { color: var(--accent); margin: 0 0 .9rem; }
.overline { color: var(--muted); }
.dot { display: inline-block; background: var(--accent); width: .44rem; aspect-ratio: 1; border-radius: 50%; margin-right: .32rem; vertical-align: .09em; }
h1, h2, h3, h4 { text-wrap: balance; }
h1, h2 { font-family: var(--serif); font-weight: 400; letter-spacing: -.045em; }
h1 { font-size: clamp(2.65rem, 6.2vw, 5.85rem); line-height: .99; max-width: 14ch; margin: 0; }
h2 { font-size: clamp(2rem, 4.1vw, 3.2rem); line-height: 1.03; margin: 0 0 1rem; }
h3, h4 { line-height: 1.3; letter-spacing: -.015em; margin: 1.7rem 0 .6rem; }
h3 { font-size: 1.25rem; } h4 { font-size: 1rem; }
p { margin: .7rem 0; }
.lede { color: var(--muted); font-size: clamp(1rem, 2.2vw, 1.13rem); max-width: 61ch; margin: 1.35rem 0 0; }
.metrics { border: 1px solid var(--line); padding: 1rem 1.05rem; border-radius: .45rem; background: var(--surface); min-width: 0; }
.metrics > div { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .3rem .75rem; }
.metrics strong { font-size: .88rem; font-variant-numeric: tabular-nums; }
.metrics small { color: var(--muted); } .metrics button { margin: .65rem 0 0; }
progress { appearance: none; display: block; width: 100%; height: .35rem; margin: .8rem 0 .63rem; border: none; border-radius: 99rem; background: var(--quiet-line); color: var(--accent); accent-color: var(--accent); }
progress::-webkit-progress-bar { background: var(--quiet-line); border-radius: 99rem; }
progress::-webkit-progress-value { background: var(--accent); border-radius: 99rem; }
progress::-moz-progress-bar { background: var(--accent); border-radius: 99rem; }
.reading-grid { display: grid; grid-template-columns: minmax(0, 1fr); min-width: 0; }
.toc { display: flex; flex-wrap: wrap; align-items: baseline; gap: .5rem .9rem; padding-block: 1.15rem; border-bottom: 1px solid var(--line); }
.toc .overline { flex-basis: 100%; margin: 0; }
.toc a { text-decoration: none; font-size: .87rem; color: var(--muted); }
.toc a:hover { color: var(--accent); text-decoration: underline; }
.sections { min-width: 0; }
.panel { border-bottom: 1px solid var(--line); padding-block: clamp(1.9rem, 4.5vw, 3.35rem); scroll-margin-block-start: .35rem; }
.panel ol, .panel ul { padding-inline-start: 1.45rem; }
.panel li + li { margin-top: .45rem; }
.task { display: grid; grid-template-columns: 1.2rem minmax(0, 1fr) auto; gap: .8rem; align-items: start; padding: .82rem .43rem; border-bottom: 1px solid var(--quiet-line); cursor: pointer; min-height: 44px; }
.task:last-child { border-bottom-color: transparent; }
.task:hover, .task:has(input:checked) { background: var(--checked); }
.task input { width: 1.16rem; height: 1.16rem; margin: .21rem 0 0; accent-color: var(--accent); cursor: pointer; }
.task strong, .task small { display: block; }
.task small { font-size: .92rem; color: var(--muted); margin-top: .18rem; }
.task em { font-size: .77rem; color: var(--muted); font-style: normal; white-space: nowrap; margin-top: .23rem; }
.month { border: 1px solid var(--line); border-radius: .4rem; margin: .65rem 0; background: var(--surface); }
.month summary { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: .15rem 1rem; cursor: pointer; padding: .88rem 1rem; list-style: none; }
.month summary::-webkit-details-marker { display: none; }
.month summary .eyebrow { margin: 0; grid-column: 1; }
.month summary strong { grid-column: 1; font-size: .99rem; font-weight: 640; }
.month summary::after { content: "+"; grid-column: 2; grid-row: 1 / 3; align-self: center; font: 400 1.4rem/1 var(--sans); color: var(--accent); }
.month[open] summary::after { content: "−"; }
.month-content { border-top: 1px solid var(--quiet-line); padding: 0 .7rem; }
.split { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .85rem; }
.split > div, aside { background: var(--wash); padding: .85rem 1rem; border-radius: .4rem; }
.split h4 { margin-top: 0; }
.table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: .4rem; margin: 1rem 0; background: var(--surface); }
table { width: 100%; min-width: 29rem; border-collapse: collapse; font-size: .9rem; }
td, th { padding: .62rem .75rem; text-align: left; vertical-align: top; border-bottom: 1px solid var(--quiet-line); }
thead { background: var(--wash); } tbody tr:last-child > * { border-bottom: 0; }
footer { padding-block: 1.2rem 2.6rem; color: var(--muted); font-size: .8rem; }
.lock { width: min(100% - 2rem, 29rem); margin: clamp(2.5rem, 13vh, 9rem) auto; padding: clamp(1.4rem, 5vw, 2.2rem); border: 1px solid var(--line); border-radius: .45rem; background: var(--surface); }
.lock h1 { font-size: clamp(2.75rem, 9vw, 4.75rem); }
.lock form { display: grid; gap: .65rem; margin: 1.65rem 0; }
.lock label { font-weight: 650; }
.lock input { width: 100%; border: 1px solid var(--line); border-radius: .35rem; background: var(--paper); color: var(--ink); padding: .65rem .75rem; }
.error { color: var(--accent); margin: 0; }
@media (min-width: 56rem) {
  .hero { grid-template-columns: minmax(0, 1fr) minmax(15rem, .38fr); gap: clamp(2rem, 5vw, 4rem); }
  .reading-grid { grid-template-columns: 10rem minmax(0, 1fr); gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
  .toc { position: sticky; top: 1.25rem; align-self: start; display: grid; padding: .5rem 1.15rem .7rem 0; margin-top: 2.5rem; border: 0; border-right: 1px solid var(--line); }
  .toc .overline { margin-bottom: .25rem; }
}
@media (max-width: 36rem) {
  .top { padding-block: .8rem; }
  .split { grid-template-columns: 1fr; }
  .task { gap: .58rem; }
  .task em { white-space: normal; max-width: 3.5rem; text-align: right; }
  .month summary { padding-inline: .8rem; }
}
`;
export const browserScript = String.raw`
(() => {
  const boxes = [...document.querySelectorAll('input[data-task]')], state = new Map();
  const count = document.getElementById('count'), meter = document.getElementById('meter');
  const save = document.getElementById('save'), retry = document.getElementById('retry');
  let running = false;
  function redraw() {
    const complete = boxes.filter(box => box.checked).length;
    count.textContent = complete + ' / ' + boxes.length + ' complete';
    meter.value = complete;
  }
  async function flush() {
    if (running || !state.size) return;
    running = true; retry.hidden = true; save.textContent = 'Saving…';
    try {
      while (state.size) {
        const [id, checked] = state.entries().next().value;
        const result = await fetch(location.pathname, {
          method: 'POST', headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({id, checked}), cache: 'no-store',
        });
        if (result.status === 401) throw new Error('Session expired. Unlock Writing again to save.');
        if (!result.ok) throw new Error('Not saved yet. Try again.');
        if (state.get(id) === checked) state.delete(id);
      }
      save.textContent = 'Saved across devices.';
    } catch (e) { save.textContent = e.message || 'Not saved yet.'; retry.hidden = false; }
    finally { running = false; }
  }
  for (const box of boxes) box.addEventListener('change', () => {
    state.set(box.dataset.task, box.checked); redraw(); flush();
  });
  retry.addEventListener('click', flush);
  addEventListener('beforeunload', e => { if (state.size) { e.preventDefault(); e.returnValue = ''; } });
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
})();
`;
