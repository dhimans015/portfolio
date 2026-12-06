export const css = String.raw`
:root{color-scheme:light dark;--bg:#f5f4f9;--card:#fff;--ink:#211b33;--muted:#58506b;--accent:#512bd4;--soft:#ede8fc;--line:#e3deee;--shadow:0 10px 32px #2c1b6111}
@media(prefers-color-scheme:dark){:root{--bg:#111018;--card:#1b1926;--ink:#f1ecfa;--muted:#c3b8d2;--accent:#beabff;--soft:#2d2346;--line:#393048;--shadow:0 12px 35px #0004}}
*{box-sizing:border-box}html{scroll-padding-top:1rem}body{margin:0;background:radial-gradient(ellipse at 45% 0%,var(--soft),transparent 39rem),var(--bg);color:var(--ink);font:16px/1.65 system-ui,sans-serif}
a{color:var(--accent)} button,input{font:inherit} button{border:0;border-radius:11px;background:var(--accent);color:var(--card);font-weight:750;padding:.65rem 1rem;cursor:pointer}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.secondary{background:var(--soft);color:var(--ink);border:1px solid var(--line)}
.top,.layout{width:min(100% - 2rem,64rem);margin:auto}.top{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1.2rem 0}.brand{text-decoration:none;color:var(--ink);font-weight:750}.brand span{color:var(--accent);margin:0 .25rem}
.hero,.lock,.panel{background:var(--card);border:1px solid var(--line);border-radius:1.35rem;box-shadow:var(--shadow)}.hero,.panel,.lock{padding:clamp(1.15rem,4vw,2.85rem)}
.hero{border-top:4px solid var(--accent)}.lock{width:min(100% - 2rem,30rem);margin:13vh auto}.lock form{display:grid;gap:.65rem;margin:1.75rem 0}.lock label{font-weight:700}.lock input{width:100%;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);padding:.6rem .75rem}.error{color:#b6464b;margin:0}
.eyebrow{font:700 .74rem/1.5 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase;color:var(--accent);margin:0 0 .65rem}.dot{display:inline-block;background:var(--accent);width:.5rem;height:.5rem;border-radius:100%;margin-right:.35rem}.lede{font-size:clamp(1rem,2.4vw,1.15rem);color:var(--muted);max-width:58ch}
h1,h2,h3,h4{line-height:1.18;margin:.05em 0 .55em;letter-spacing:-.025em;text-wrap:balance}h1{font-size:clamp(2.25rem,6vw,4.3rem);max-width:18ch}h2{font-size:clamp(1.45rem,4vw,2.2rem)}h3{font-size:1.2rem;margin-top:1.5rem}h4{font-size:1.03rem;margin-top:.9rem}p{margin:.65rem 0}li+li{margin-top:.4rem}
.metrics{margin-top:1.4rem;padding:1rem 1.15rem;border-radius:1rem;background:var(--soft)}.metrics>div{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.3rem .8rem;align-items:center}.metrics span{font:700 .72rem ui-monospace,monospace;letter-spacing:.08em}.metrics small{color:var(--muted)}progress{display:block;width:100%;height:.7rem;margin:.65rem 0;accent-color:var(--accent)}
.toc{display:flex;flex-wrap:wrap;gap:.4rem;margin:1.15rem 0}.toc a{padding:.36rem .75rem;border-radius:100px;border:1px solid var(--line);background:var(--card);text-decoration:none;font-size:.88rem;font-weight:650}.toc a:hover{background:var(--soft)}.panel{margin:0 0 1rem}
.task{display:flex;align-items:flex-start;gap:.75rem;padding:.8rem;margin:.55rem 0;border-radius:.78rem;border:1px solid var(--line);cursor:pointer;min-height:44px}.task:hover,.task:has(input:checked){background:var(--soft)}.task input{width:1.25rem;height:1.25rem;flex:0 0 1.25rem;margin:.17rem 0 0;accent-color:var(--accent);cursor:pointer}.task span{flex:1;min-width:0}.task strong,.task small{display:block}.task small{font-size:.92rem;color:var(--muted);margin-top:.15rem}.task em{font-size:.78rem;color:var(--muted);white-space:nowrap;font-style:normal}
.month{border:1px solid var(--line);border-radius:.9rem;margin:.65rem 0;background:var(--bg)}.month summary{cursor:pointer;padding:.85rem 1rem}.month summary strong{display:block;margin-left:1rem}.month summary .eyebrow{display:inline}.month-content{padding:0 .8rem .65rem}.month-content .task{background:var(--card)}.month-content .task:has(input:checked){background:var(--soft)}
.split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.85rem}.split>div,aside{padding:.85rem 1rem;background:var(--soft);border-radius:.85rem}
.table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:.75rem;margin:1rem 0}table{width:100%;border-collapse:collapse;min-width:29rem;font-size:.91rem}td,th{padding:.64rem .75rem;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}thead{background:var(--soft)}tbody tr:last-child>*{border-bottom:0}footer{padding:1rem 0 2rem;color:var(--muted)}
@media(max-width:35rem){.split{grid-template-columns:1fr}.task{gap:.6rem}.task em{white-space:normal;max-width:3.3rem;text-align:right}.top{padding:.7rem 0}}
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
