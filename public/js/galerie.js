/* Galerie : filtres + visionneuse accessible (<dialog>). Sans JavaScript, la grille et les liens restent utilisables. */
(function () {
  var grid = document.querySelector("[data-grid]");
  if (!grid) return;
  var filters = document.querySelector("[data-filtres]");
  var empty = document.querySelector("[data-empty]");
  var items = Array.prototype.slice.call(grid.querySelectorAll(".galerie-item"));

  if (filters) {
    filters.hidden = false;
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      filters.querySelectorAll("[data-filter]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      var shown = 0;
      items.forEach(function (li) {
        var ok = f === "all" || li.getAttribute("data-cat") === f;
        li.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  var dlg = document.querySelector("[data-lightbox-dialog]");
  if (!dlg || typeof dlg.showModal !== "function") return;
  var img = dlg.querySelector("[data-lb-img]");
  var title = dlg.querySelector("[data-lb-title]");
  var link = dlg.querySelector("[data-lb-link]");
  var current = null;
  var opener = null;

  function visible() { return items.filter(function (li) { return !li.hidden; }); }
  function show(li) {
    var a = li.querySelector("[data-lightbox]");
    var src = li.querySelector("img");
    current = li;
    img.src = a.getAttribute("href");
    img.alt = src.getAttribute("alt") || "";
    title.textContent = a.getAttribute("data-title") || "";
    link.href = a.getAttribute("data-link") || "/";
    link.textContent = (a.getAttribute("data-link-label") || "En savoir plus") + " →";
  }
  function step(d) {
    var v = visible();
    if (!v.length) return;
    var i = v.indexOf(current);
    show(v[(i + d + v.length) % v.length]);
  }

  grid.addEventListener("click", function (e) {
    var a = e.target.closest("[data-lightbox]");
    if (!a) return;
    e.preventDefault();
    opener = a;
    show(a.closest(".galerie-item"));
    dlg.showModal();
  });
  dlg.querySelector("[data-lb-close]").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector("[data-lb-prev]").addEventListener("click", function () { step(-1); });
  dlg.querySelector("[data-lb-next]").addEventListener("click", function () { step(1); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  dlg.addEventListener("close", function () { if (opener) opener.focus(); });
})();
