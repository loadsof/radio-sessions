/* Shared art and chrome: the painted meadow behind every page, the brand tile,
   record "bubbles" and the ON AIR ticker. Original SVG artwork, drawn in the
   spirit of the Cozeeclaw workspace (sky, snowy peak, lake, blossom, meadow). */
window.RADIO_ART = (() => {
  const record = (label) => `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="50" fill="#1f2a22"/>
    <circle cx="50" cy="50" r="43" fill="none" stroke="#33413a" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="36" fill="none" stroke="#33413a" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="29" fill="none" stroke="#33413a" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="19" fill="${label}"/>
    <circle cx="50" cy="50" r="3.2" fill="#fffdf8"/>
    <path d="M24 30 A34 34 0 0 1 44 17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".22"/>
  </svg>`;

  // Meadow palette: blossom, sunflower, tulip, leaf, sky, lilac, kraft, lake
  const colours = ["#f4b8cc","#ffd772","#e9606a","#6cc08a","#8fc6ef","#b9a3e3","#f6e7c6","#5fa8c9"];

  const tile = `<svg viewBox="0 0 46 46" aria-hidden="true">
    <defs><linearGradient id="tileg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb7ea"/><stop offset="1" stop-color="#d6e9f7"/></linearGradient></defs>
    <rect width="46" height="46" fill="url(#tileg)"/>
    <circle cx="35" cy="11" r="5.5" fill="#ffd772"/>
    <path d="M4 34 L19 13 L34 34 Z" fill="#8d9db6"/>
    <path d="M15 18.6 L19 13 L23 18.6 L20.6 17.4 L19 19.2 L17.3 17.4 Z" fill="#fff"/>
    <path d="M0 33 Q12 29 23 32 T46 31 V46 H0 Z" fill="#6fb24f"/>
    <path d="M0 39 Q14 35 28 38 T46 37 V46 H0 Z" fill="#3f8a3a"/>
    <circle cx="10" cy="38" r="2.3" fill="#ffd772"/><circle cx="10" cy="38" r="1" fill="#7a4a1c"/>
    <circle cx="37" cy="40" r="1.9" fill="#f4b8cc"/>
  </svg>`;

  // Blossom canopy: a cluster of soft circles
  const canopy = (cx, cy, r, seed) => {
    let s = "";
    const n = 90;
    for (let i = 0; i < n; i++) {
      const a = (i * 137.5 + seed * 11) * Math.PI / 180;
      const d = r * Math.sqrt((i + .5) / n);
      const rr = r * (0.11 + ((i * 13 + seed) % 9) / 90);
      // lighter on top, deeper underneath, like light through blossom
      const y = Math.sin(a) * d * 0.68;
      const shade = y < -r * .2 ? ["#fbe1ea", "#f7cddb", "var(--blossom)"][(i + seed) % 3]
                  : y > r * .25 ? ["#e592ad", "#eaa2bb", "var(--blossom)"][(i + seed) % 3]
                  : ["var(--blossom)", "#f7cddb", "#eaa2bb", "#fbe1ea"][(i + seed) % 4];
      s += `<circle cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + y).toFixed(1)}" r="${rr.toFixed(1)}" fill="${shade}" opacity=".9"/>`;
    }
    return s;
  };
  const tree = (x, base, h, lean, r, seed) => `
    <path d="M${x - 9} ${base} C${x - 6} ${base - h * .45} ${x + lean * .4} ${base - h * .7} ${x + lean} ${base - h} L${x + lean + 7} ${base - h + 4} C${x + lean * .5 + 8} ${base - h * .62} ${x + 6} ${base - h * .4} ${x + 10} ${base} Z" fill="#7a5038"/>
    <path d="M${x + lean * .55} ${base - h * .72} q${-r * .5} ${-r * .25} ${-r * .8} ${-r * .55}" stroke="#7a5038" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${canopy(x + lean, base - h - r * .15, r, seed)}`;
  const flower = (x, y, s, petal, eye) => {
    let p = "";
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      p += `<ellipse cx="${(x + Math.cos(a) * s).toFixed(1)}" cy="${(y + Math.sin(a) * s).toFixed(1)}" rx="${(s * .62).toFixed(1)}" ry="${(s * .34).toFixed(1)}" transform="rotate(${i * 45} ${(x + Math.cos(a) * s).toFixed(1)} ${(y + Math.sin(a) * s).toFixed(1)})" fill="${petal}"/>`;
    }
    return `<path d="M${x} ${y + s} q${s * .3} ${s * 3} ${-s * .2} ${s * 6}" stroke="#2f7a3a" stroke-width="${(s * .22).toFixed(1)}" fill="none"/>${p}<circle cx="${x}" cy="${y}" r="${(s * .55).toFixed(1)}" fill="${eye}"/>`;
  };

  function scene() {
    if (document.querySelector(".scene")) return;
    const blades = Array.from({length: 70}, (_, i) => {
      const x = (i * 97) % 1600, y = 760 + ((i * 53) % 240), h = 26 + (i * 17) % 40, b = ((i * 31) % 18) - 9;
      return `<path d="M${x} ${y} q${b} ${-h * .6} ${b * 1.6} ${-h}" stroke="${i % 3 ? "var(--grass-1)" : "#8fca6a"}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
    }).join("");
    const dots = Array.from({length: 46}, (_, i) => {
      const x = (i * 211) % 1600, y = 700 + ((i * 89) % 290), c = ["#fffdf8", "#ffd772", "var(--blossom)", "#b9a3e3"][i % 4];
      return `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="${c}" opacity=".85"/>`;
    }).join("");
    const petals = Array.from({length: 14}, (_, i) =>
      `<ellipse class="petal" cx="${120 + (i * 113) % 1500}" cy="0" rx="5" ry="3.2" fill="var(--blossom)" opacity=".85" style="animation-duration:${14 + (i % 5) * 4}s;animation-delay:-${(i * 3.1).toFixed(1)}s"/>`).join("");

    const el = document.createElement("div");
    el.className = "scene";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice">
      <defs>
        <filter id="soft"><feGaussianBlur stdDeviation="14"/></filter>
        <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--rock)"/><stop offset="1" stop-color="var(--sky-mid)"/></linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lake)"/><stop offset="1" stop-color="var(--sky-mid)"/></linearGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--grass-1)"/><stop offset=".55" stop-color="var(--grass-2)"/><stop offset="1" stop-color="var(--grass-3)"/></linearGradient>
      </defs>
      <g filter="url(#soft)" fill="#fff" opacity=".85">
        <g class="cloud"><ellipse cx="560" cy="150" rx="210" ry="70"/><ellipse cx="680" cy="110" rx="150" ry="80"/><ellipse cx="450" cy="190" rx="140" ry="50"/></g>
        <g class="cloud b"><ellipse cx="1180" cy="200" rx="230" ry="80"/><ellipse cx="1060" cy="160" rx="140" ry="70"/></g>
        <g class="cloud"><ellipse cx="140" cy="260" rx="160" ry="50"/></g>
      </g>
      <path d="M280 640 L520 380 L640 470 L760 330 L820 380 L900 300 L1010 420 L1120 360 L1360 640 Z" fill="var(--rock)" opacity=".35"/>
      <path d="M520 640 L812 232 L1100 640 Z" fill="url(#mtn)"/>
      <path d="M736 340 L812 232 L890 344 L858 330 L834 352 L812 326 L786 356 L762 334 Z" fill="var(--snow)"/>
      <path d="M812 232 L890 344 L858 330 L834 352 L812 326 Z" fill="#000" opacity=".06"/>
      <path d="M0 640 Q220 590 460 625 T900 615 T1320 600 T1600 625 V700 H0 Z" fill="var(--hill)"/>
      <path d="M160 668 Q600 640 1060 652 Q1340 660 1500 676 Q1080 708 560 700 Q300 696 160 668 Z" fill="url(#lake)" opacity=".95"/>
      <g stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"><path d="M420 676 h70"/><path d="M760 668 h110"/><path d="M1120 680 h60"/></g>
      <path d="M0 690 Q300 666 620 688 T1220 684 T1600 678 V1000 H0 Z" fill="url(#field)"/>
      ${dots}${blades}
      ${tree(170, 760, 260, -30, 150, 3)}
      ${tree(1440, 780, 300, 40, 170, 7)}
      ${tree(1240, 720, 170, 18, 95, 11)}
      ${flower(1080, 830, 26, "#ffd772", "#7a4a1c")}
      ${flower(300, 900, 18, "#ffd772", "#7a4a1c")}
      ${flower(1340, 930, 15, "#fffdf8", "#ffd772")}
      <path d="M560 840 q-14 -36 6 -48 q14 -8 22 8 q8 -16 22 -8 q20 12 6 48 q-16 20 -56 0 Z" fill="#e9606a"/>
      <path d="M588 845 q4 50 -6 90" stroke="#2f7a3a" stroke-width="5" fill="none"/>
      ${petals}
    </svg>`;
    document.body.prepend(el);
  }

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

  scene();
  return { record, tile, pile, ticker, colours, scene };
})();
