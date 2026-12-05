/* Lexique : recherche, filtre par catégorie, tri. Le contenu est déjà dans la page (SEO) ; ce script ne fait que le filtrer. */
(function () {
  var root = document.querySelector("[data-lexique]");
  if (!root) return;
  var q = root.querySelector("[data-lex-q]");
  var sortSel = root.querySelector("[data-lex-sort]");
  var list = root.querySelector("[data-lex-list]");
  var items = Array.prototype.slice.call(list.children);
  var count = root.querySelector("[data-lex-count]");
  var empty = root.querySelector("[data-lex-empty]");
  var chips = root.querySelectorAll(".lex-chip");
  var letters = root.querySelectorAll("[data-lex-letters] a");
  var catLabels = {};
  chips.forEach(function (c) { catLabels[c.dataset.cat] = c.textContent; });
  var cat = "";
  var orig = items.slice();

  function norm(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(); }

  function sorted() {
    var mode = sortSel.value;
    var a = orig.slice();
    if (mode === "za") a.reverse();
    if (mode === "cat") {
      a.sort(function (x, y) {
        var cx = catLabels[x.dataset.cat], cy = catLabels[y.dataset.cat];
        return cx === cy ? x.dataset.term.localeCompare(y.dataset.term, "fr") : cx.localeCompare(cy, "fr");
      });
    }
    return a;
  }

  function render() {
    var term = norm(q.value);
    var shown = 0, present = {};
    sorted().forEach(function (el) {
      list.appendChild(el);
      var ok = (!cat || el.dataset.cat === cat) && (!term || el.dataset.text.indexOf(term) !== -1);
      el.hidden = !ok;
      if (ok) { shown++; present[el.dataset.letter] = el.id; }
    });
    // Lettres : actives seulement si un terme visible commence par elles (et seulement en tri alphabétique).
    letters.forEach(function (a) {
      var l = a.dataset.letter;
      a.classList.toggle("is-off", !present[l]);
      a.setAttribute("aria-disabled", present[l] ? "false" : "true");
      if (present[l]) a.setAttribute("href", "#" + present[l]); else a.removeAttribute("href");
    });
    root.querySelector("[data-lex-letters]").hidden = sortSel.value === "cat";
    count.textContent = shown + (shown > 1 ? " termes" : " terme");
    empty.hidden = shown !== 0;
  }

  q.addEventListener("input", render);
  sortSel.addEventListener("change", render);
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      cat = c.dataset.cat;
      chips.forEach(function (x) { x.classList.toggle("is-active", x === c); x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
      render();
    });
  });
  // « Voir aussi » : lève les filtres pour que le terme visé soit toujours affiché.
  root.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-lex-jump]");
    if (!a) return;
    q.value = ""; cat = "";
    chips.forEach(function (x) { x.classList.toggle("is-active", x.dataset.cat === ""); });
    render();
  });
  render();
  if (location.hash.length > 1) {
    var t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(function () { t.scrollIntoView({ block: "center" }); }, 50);
  }
})();
