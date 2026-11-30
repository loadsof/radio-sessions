{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  const fmt = d => new Date(d + "T00:00:00").toLocaleDateString("en-AU", {weekday:"short", day:"numeric", month:"short", year:"numeric"});
  const played = slug => {
    try { return Object.keys(JSON.parse(localStorage.getItem("onair-played-" + slug) || "{}")).length; }
    catch (e) { return 0; }
  };
  document.getElementById("mark").innerHTML = window.RADIO_ART.mark;
  document.getElementById("collage").innerHTML = window.RADIO_ART.collage;
  const box = document.getElementById("shows");

  fetch("shows/index.json", {cache: "no-cache"})
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(list => {
      list.sort((a, b) => b.date.localeCompare(a.date));
      document.getElementById("showCount").textContent = list.length + (list.length === 1 ? " show" : " shows");
      if (!list.length) { box.innerHTML = '<p class="msg">No shows yet.</p>'; return; }
      box.innerHTML = list.map((s, i) => {
        const p = played(s.slug);
        const tags = `<span class="tag count">${Number(s.tracks)} tracks</span>` +
          (p ? `<span class="tag local">${p} played</span>` : "");
        return `<a class="show${i === 0 ? " latest" : ""}" href="show.html?show=${encodeURIComponent(s.slug)}">
          <span class="date">${esc(fmt(s.date))}</span>
          <span class="name">${esc(s.title)}</span>
          <span class="info">${tags}</span>
        </a>`;
      }).join("");
    })
    .catch(() => { box.innerHTML = '<p class="msg">Couldn\'t load the show list. Try refreshing.</p>'; });
}
