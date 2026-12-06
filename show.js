{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  const list = document.getElementById("list");
  const compactBtn = document.getElementById("compactBtn");
  const hideBtn = document.getElementById("hideBtn");
  const resetBtn = document.getElementById("resetBtn");
  const slug = new URLSearchParams(location.search).get("show") || "";
  const KEY = "onair-played-" + slug;
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { state = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  const art = window.RADIO_ART;
  document.getElementById("tile").innerHTML = art.tile;
  const tracks = [];
  const tickSvg = '<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
  const chevSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  let total = 0;

  function render() {
    let done = 0, nextSet = false;
    document.querySelectorAll(".card").forEach(c => {
      const p = !!state[c.id];
      c.classList.toggle("played", p);
      c.querySelector(".playedat").textContent = p ? "Played " + state[c.id] + " :)" : "";
      c.classList.remove("next");
      if (p) done++;
      else if (!nextSet) { c.classList.add("next"); nextSet = true; }
    });
    document.getElementById("count").textContent = `${done} of ${total} played`;
    document.getElementById("bar").style.width = (total ? done / total * 100 : 0) + "%";
    updateTicker(done);
  }
  let lastTicker = "";
  function updateTicker(done) {
    const left = tracks.filter(t => !state[t.id]);
    const items = left.length
      ? [`Up next: ${left[0].title} by ${left[0].artist}`]
          .concat(left[1] ? [`Then: ${left[1].title} by ${left[1].artist}`] : [])
          .concat([`${done} of ${total} played`, left.length === 1 ? "Last track of the night :)" : `${left.length} tracks to go`])
      : [`All ${total} tracks played. Great show :)`];
    const key = items.join("|");
    if (key !== lastTicker) { lastTicker = key; art.ticker(items); }
  }
  function syncCompactLabel() {
    compactBtn.textContent = document.querySelector(".card:not(.closed)") ? "Compact all" : "Expand all";
  }
  function setOpen(card, open) {
    card.classList.toggle("closed", !open);
    card.querySelector(".acc").setAttribute("aria-expanded", open ? "true" : "false");
    syncCompactLabel();
  }

  function build(show) {
    document.title = show.title + " | On-Air Track Notes";
    const d = new Date(show.date + "T00:00:00").toLocaleDateString("en-AU", {weekday:"short", day:"numeric", month:"short"});
    document.getElementById("showTitle").textContent = `${show.title}, ${d}`;
    list.innerHTML = "";
    let n = 0;
    show.sets.forEach((set, si) => {
      const h = document.createElement("div");
      h.className = "set";
      h.innerHTML = `<h2>${esc(set.name)}</h2><span class="label">${set.tracks.length} tracks</span>`;
      list.appendChild(h);
      set.tracks.forEach(tr => {
        n++;
        const el = document.createElement("div");
        el.className = "card"; el.id = "t" + n;
        tracks.push({id: el.id, title: tr.title, artist: tr.artist});
        const tags = (tr.tags || []).map(t => t === "local" ? '<span class="tag local">Aussie</span>' : t === "new" ? '<span class="tag new">New</span>' : "").join("");
        el.innerHTML = `
          <div><button class="tick" aria-label="Mark played">${tickSvg}</button><div class="num">${n}</div></div>
          <div>
            <div class="head"><span class="title">${esc(tr.title)}</span><span class="artist">${esc(tr.artist)}</span><span class="tags">${tags}</span><button class="acc" aria-expanded="true" aria-label="Show or hide facts">${chevSvg}</button></div>
            <div class="meta">${esc(tr.album || "")}</div>
            <p class="hook-line"><span class="hook">${esc(tr.hook || "")}</span></p>
            <ul class="facts">${(tr.facts || []).map(x => "<li>" + esc(x) + "</li>").join("")}</ul>
            ${tr.segue ? '<div class="segue">' + esc(tr.segue) + "</div>" : ""}
            <div class="playedat"></div>
          </div>`;
        el.querySelector(".tick").addEventListener("click", () => {
          if (state[el.id]) delete state[el.id];
          else state[el.id] = new Date().toLocaleTimeString("en-AU", {hour:"numeric", minute:"2-digit"});
          save(); render();
        });
        el.querySelector(".acc").addEventListener("click", () => setOpen(el, el.classList.contains("closed")));
        list.appendChild(el);
      });
    });
    total = n;
    render();
  }

  compactBtn.addEventListener("click", () => {
    const anyOpen = !!document.querySelector(".card:not(.closed)");
    document.querySelectorAll(".card").forEach(c => setOpen(c, !anyOpen));
  });
  hideBtn.addEventListener("click", () => { document.body.classList.toggle("hideplayed"); hideBtn.classList.toggle("on"); });
  document.getElementById("nextBtn").addEventListener("click", () => {
    const nx = document.querySelector(".card.next");
    if (nx) nx.scrollIntoView({behavior: "smooth", block: "center"});
  });
  let armed = null;
  resetBtn.addEventListener("click", () => {
    if (!armed) {
      resetBtn.classList.add("armed"); resetBtn.textContent = "Tap again to reset";
      armed = setTimeout(() => { armed = null; resetBtn.classList.remove("armed"); resetBtn.textContent = "Reset"; }, 3000);
      return;
    }
    clearTimeout(armed); armed = null; resetBtn.classList.remove("armed"); resetBtn.textContent = "Reset";
    state = {}; save(); render();
  });

  if (!/^[\w-]+$/.test(slug)) {
    list.innerHTML = '<p class="msg">No show picked. <a href="./">Go to the archive</a>.</p>';
    art.ticker(["No show picked. Head back to the archive :)"]);
  } else {
    fetch("shows/" + slug + ".json", {cache: "no-cache"})
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(build)
      .catch(() => { list.innerHTML = '<p class="msg">Couldn\'t find that show. <a href="./">Back to the archive</a>.</p>'; art.ticker(["Couldn't find that show"]); });
  }
}
