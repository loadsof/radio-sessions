/* Shared art and chrome: brand tile, record "bubbles" and the ON AIR ticker.
   Original SVG artwork. */
window.RADIO_ART = (() => {
  const record = (label) => `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="50" fill="#141414"/>
    <circle cx="50" cy="50" r="43" fill="none" stroke="#2E2E2E" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="36" fill="none" stroke="#2E2E2E" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="29" fill="none" stroke="#2E2E2E" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="19" fill="${label}"/>
    <circle cx="50" cy="50" r="3.2" fill="#E0F7FA"/>
    <path d="M24 30 A34 34 0 0 1 44 17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22"/>
  </svg>`;

  const inner = record("#FFEB3B").replace(/<\/?svg[^>]*>/g, "");
  const tile = `<svg viewBox="0 0 46 46" aria-hidden="true">
    <defs><linearGradient id="tileg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3FF"/><stop offset="1" stop-color="#2196F3"/></linearGradient></defs>
    <rect width="46" height="46" fill="url(#tileg)"/>
    <rect y="33" width="46" height="13" fill="#4CAF50"/>
    <g transform="translate(5 6) scale(.3)">${inner}</g>
    <path d="M38 8 v16" stroke="#1B2838" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="35" cy="25" r="3.6" fill="#1B2838"/>
  </svg>`;

  const colours = ["#F44336","#FF9800","#FFEB3B","#4CAF50","#2196F3","#9C27B0","#E91E63","#00BCD4"];

  // A pile of records along the bottom of the hero, settling like a heap.
  function pile(el) {
    const w = el.clientWidth || 900;
    const rows = w < 520 ? [[62, 0], [56, 42]] : [[74, 0], [66, 50], [58, 92]];
    let html = "", i = 0;
    rows.forEach(([size, lift], r) => {
      const step = size * 0.92;
      const count = Math.floor((w - size * 0.6) / step) - r * 2;
      const offset = (w - (count - 1) * step - size) / 2;
      for (let c = 0; c < count; c++) {
        if (r > 0 && (c * 7 + r * 3) % 5 === 0) continue;   // gaps so it looks heaped
        const jitter = ((c * 37 + r * 11) % 9) - 4;
        const x = offset + c * step + jitter;
        const y = lift + (((c * 13 + r) % 7) - 3);
        const rot = ((c * 47 + r * 29) % 60) - 30;
        const col = colours[(c * 3 + r * 5) % colours.length];
        html += `<span class="bubble" style="left:${x}px;bottom:${y}px;width:${size}px;height:${size}px;transform:rotate(${rot}deg);animation-delay:${(i++ % 14) * 55}ms">${record(col)}</span>`;
      }
    });
    el.innerHTML = html;
  }

  // ON AIR ticker: text set with textContent, duplicated for a seamless loop.
  function ticker(items) {
    const run = document.getElementById("tickerRun");
    if (!run) return;
    run.innerHTML = "";
    for (let k = 0; k < 2; k++) items.forEach(t => {
      const s = document.createElement("span");
      s.textContent = t;
      run.appendChild(s);
    });
    run.style.animationDuration = Math.max(24, items.join(" ").length * 0.22) + "s";
  }

  return { record, tile, pile, ticker, colours };
})();
