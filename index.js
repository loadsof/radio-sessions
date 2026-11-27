{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  const fmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-AU", {weekday:"short", day:"numeric", month:"short", year:"numeric"});
  const played = slug => {
    try { return Object.keys(JSON.parse(localStorage.getItem("onair-played-" + slug) || "{}")).length; }
    catch (e) { return 0; }
  };
  const box = document.getElementById("shows");

  fetch("shows/index.json", {cache: "no-cache"})
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(list => {
      list.sort((a, b) => b.date.localeCompare(a.date));
      if (!list.length) { box.innerHTML = '<p class="msg">No shows yet.</p>'; return; }
      box.innerHTML = list.map((s, i) => {
        const p = played(s.slug);
        const info = p ? `<span class="done">${p} of ${s.tracks} played</span>` : `${s.tracks} tracks`;
        return `<a class="show${i === 0 ? " latest" : ""}" href="show.html?show=${encodeURIComponent(s.slug)}">
          <span class="date">${esc(fmt(s.date))}</span>
          <span class="name">${esc(s.title)}</span>
          <span class="info">${info}</span>
        </a>`;
      }).join("");
    })
    .catch(() => { box.innerHTML = '<p class="msg">Couldn\'t load the show list. Try refreshing.</p>'; });
}
