/**
 * Blog : filtres par catégorie + pagination automatique.
 *
 * Rien à modifier ici quand tu ajoutes un article : les cartes sont générées depuis
 * src/data/articles.ts et le nombre de pages est recalculé à partir des cartes présentes.
 * Réglages (articles par page, nombre maximum de numéros) : en haut de src/pages/pages/blog.astro.
 */
(function () {
  "use strict";

  // ── Numéros de pages à afficher ──────────────────────────────
  // Au plus `max` numéros, les pages masquées étant remplacées par « … ».
  //   9 pages, max 7 :  1 2 3 4 … 7 8 9   |   1 … 4 5 6 … 9   |   1 2 3 … 6 7 8 9
  function pageItems(current, total, max) {
    const range = (from, to) => {
      const r = [];
      for (let i = from; i <= to; i++) r.push(i);
      return r;
    };
    if (total <= max) return range(1, total);

    const head = Math.ceil(max / 2); // 4 numéros en début de série quand max = 7
    const tail = max - head; //         3 numéros en fin de série
    let pages;
    if (current <= head - 1) {
      pages = range(1, head).concat(range(total - tail + 1, total));
    } else if (current >= total - head + 2) {
      pages = range(1, tail).concat(range(total - head + 1, total));
    } else {
      const around = Math.max(1, Math.floor((max - 3) / 2) - 1); // 1 → page-1, page, page+1
      pages = [1].concat(range(current - around, current + around), [total]);
    }
    pages = pages
      .filter((p, i, a) => a.indexOf(p) === i)
      .sort((a, b) => a - b);

    // Un « … » qui ne masquerait qu'une seule page est remplacé par cette page (si on reste ≤ max).
    const items = [];
    let count = pages.length;
    pages.forEach((p, i) => {
      if (i > 0) {
        const gap = p - pages[i - 1];
        if (gap === 2 && count < max) {
          items.push(pages[i - 1] + 1);
          count++;
        } else if (gap >= 2) {
          items.push("…");
        }
      }
      items.push(p);
    });
    return items;
  }

  // Export pour les tests (Node) : sans effet dans le navigateur.
  if (typeof module !== "undefined" && module.exports) module.exports = { pageItems };
  if (typeof document === "undefined") return;

  // ── Éléments ─────────────────────────────────────────────────
  const grid = document.querySelector(".blog-grid");
  const pagination = document.querySelector(".pagination");
  if (!grid || !pagination) return;

  const filtersBar = document.querySelector(".blog-filters");
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const allCards = [...grid.querySelectorAll(".blog-card")];
  const prevBtn = pagination.querySelector(".page-btn.prev");
  const nextBtn = pagination.querySelector(".page-btn.next");

  const PER_PAGE = parseInt(grid.dataset.perPage, 10) || 9;
  const MAX_NUMBERS = Math.max(5, parseInt(pagination.dataset.maxNumbers, 10) || 7);
  // Sur petit écran on affiche au plus 5 numéros pour tenir sur une ligne.
  const smallScreen = window.matchMedia("(max-width: 560px)");
  const maxNumbers = () => (smallScreen.matches ? Math.min(MAX_NUMBERS, 5) : MAX_NUMBERS);

  let currentPage = 1;
  let activeFilter = "all";
  let query = "";

  // ── Recherche ────────────────────────────────────────────────
  const searchInput = document.getElementById("blog-search-input");
  const clearBtn = document.querySelector(".blog-search-clear");
  const statusEl = document.querySelector(".blog-search-status");
  const emptyEl = document.querySelector(".blog-empty");
  const originalOrder = allCards.slice();

  // minuscules + sans accents : « Clé » trouve « cle »
  const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const terms = () => normalize(query).split(/\s+/).filter(Boolean);

  // Score d'une carte pour les mots recherchés : tous les mots doivent être présents (ET).
  function score(card, words) {
    const title = card.dataset.searchTitle || "";
    const body = card.dataset.searchBody || "";
    let total = 0;
    for (const w of words) {
      const inTitle = title.includes(w);
      const inBody = body.includes(w);
      if (!inTitle && !inBody) return 0;
      total += (inTitle ? 3 : 0) + (inBody ? 1 : 0);
    }
    return total;
  }

  // ── Cartes du filtre actif ───────────────────────────────────
  function getFilteredCards() {
    let cards = originalOrder;
    if (activeFilter !== "all") {
      cards = cards.filter((card) => card.dataset.category.split(" ").includes(activeFilter));
    }
    const words = terms();
    if (words.length === 0) return cards;
    // pertinence décroissante, à égalité l'ordre d'origine (le plus récent d'abord)
    return cards
      .map((card, i) => ({ card, i, s: score(card, words) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.i - b.i)
      .map((x) => x.card);
  }

  // ── Compteurs des filtres : nombre d'articles par catégorie (suit la recherche) ──
  function updateCounts() {
    const words = terms();
    filterButtons.forEach((btn) => {
      const id = btn.dataset.filter;
      const n = originalOrder.filter(
        (c) =>
          (id === "all" || c.dataset.category.split(" ").includes(id)) &&
          (words.length === 0 || score(c, words) > 0)
      ).length;
      const badge = btn.querySelector(".filter-count");
      const sr = btn.querySelector(".sr-only");
      if (badge) badge.textContent = n;
      if (sr) sr.textContent = " (" + n + " article" + (n > 1 ? "s" : "") + ")";
      btn.classList.toggle("is-empty", n === 0);
    });
  }

  // ── Adresse : ?cat=securite&page=3 (le bouton Retour retrouve la bonne page) ──
  function writeUrl() {
    const params = new URLSearchParams(location.search);
    if (activeFilter === "all") params.delete("cat");
    else params.set("cat", activeFilter);
    if (query.trim()) params.set("q", query.trim());
    else params.delete("q");
    if (currentPage === 1) params.delete("page");
    else params.set("page", String(currentPage));
    const qs = params.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const cat = params.get("cat");
    if (cat && filterButtons.some((b) => b.dataset.filter === cat)) activeFilter = cat;
    query = (params.get("q") || "").slice(0, 80);
    if (searchInput) searchInput.value = query;
    const page = parseInt(params.get("page"), 10);
    return page > 0 ? page : 1;
  }

  // ── Affiche une page ─────────────────────────────────────────
  function showPage(page, scrollToTop) {
    const filtered = getFilteredCards();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    currentPage = Math.min(Math.max(1, page), totalPages);

    const start = (currentPage - 1) * PER_PAGE;
    allCards.forEach((card) => (card.style.display = "none"));
    const visible = filtered.slice(start, start + PER_PAGE);
    visible.forEach((card) => (card.style.display = "block"));
    // pendant une recherche, l'ordre de la grille suit la pertinence ; sinon ordre d'origine
    grid.append(...(query.trim() ? filtered : originalOrder).concat(allCards).filter((c, i, a) => a.indexOf(c) === i));

    updateCounts();
    const searching = query.trim().length > 0;
    if (clearBtn) clearBtn.hidden = !searching;
    if (emptyEl) emptyEl.hidden = filtered.length > 0;
    if (statusEl) {
      statusEl.textContent = searching && filtered.length > 0
        ? filtered.length + (filtered.length > 1 ? " articles trouvés" : " article trouvé")
        : "";
    }

    pagination.classList.toggle("display-none", totalPages <= 1);
    renderNumbers(totalPages);
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;
    writeUrl();

    if (scrollToTop && filtersBar) {
      const top = filtersBar.getBoundingClientRect().top + window.scrollY - 130;
      if (window.scrollY > top) {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top, behavior: calm ? "auto" : "smooth" });
      }
    }
  }

  // ── Boutons numérotés ────────────────────────────────────────
  function renderNumbers(totalPages) {
    pagination.querySelectorAll("[data-page], .page-ellipsis").forEach((el) => el.remove());
    pageItems(currentPage, totalPages, maxNumbers()).forEach((item) => {
      let el;
      if (item === "…") {
        el = document.createElement("span");
        el.className = "page-ellipsis";
        el.setAttribute("aria-hidden", "true");
        el.textContent = "…";
      } else {
        el = document.createElement("button");
        el.type = "button";
        el.className = "page-btn" + (item === currentPage ? " active" : "");
        el.dataset.page = String(item);
        el.textContent = String(item);
        el.setAttribute("aria-label", "Page " + item);
        if (item === currentPage) el.setAttribute("aria-current", "page");
      }
      pagination.insertBefore(el, nextBtn);
    });
  }

  // ── Évènements ───────────────────────────────────────────────
  pagination.addEventListener("click", (event) => {
    const btn = event.target.closest(".page-btn");
    if (!btn || btn.disabled) return;
    if (btn === prevBtn) showPage(currentPage - 1, true);
    else if (btn === nextBtn) showPage(currentPage + 1, true);
    else if (btn.dataset.page) showPage(parseInt(btn.dataset.page, 10), true);
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      showPage(1, false);
    });
  });

  let timer;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        query = searchInput.value;
        showPage(1, false);
      }, 120);
    });
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && searchInput.value) resetSearch();
    });
  }
  function resetSearch() {
    query = "";
    if (searchInput) searchInput.value = "";
    showPage(1, false);
    if (searchInput) searchInput.focus();
  }
  if (clearBtn) clearBtn.addEventListener("click", resetSearch);
  const resetAll = document.querySelector(".blog-empty-reset");
  if (resetAll) {
    resetAll.addEventListener("click", () => {
      activeFilter = "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      resetSearch();
    });
  }

  smallScreen.addEventListener("change", () => showPage(currentPage, false));

  // ── Initialisation ───────────────────────────────────────────
  const startPage = readUrl();
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === activeFilter));
  showPage(startPage, false);
})();
