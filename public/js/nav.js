/* Menu principal : dropdowns au survol (CSS) + clavier / tactile / mobile (accordéon). Voir src/data/navigation.ts */
(function () {
  var header = document.getElementById("header");
  var list = document.getElementById("mn-list");
  var burger = document.getElementById("hamburger");
  if (!header || !list || !burger) return;
  document.documentElement.classList.add("js-nav"); // le survol est alors géré ici (délais d'intention), pas par le CSS
  var items = Array.prototype.slice.call(list.querySelectorAll("[data-mn-item]"));
  var mq = window.matchMedia("(max-width: 1380px)");
  var canHover = window.matchMedia("(hover: hover)");

  function setOpen(li, open) {
    li.classList.toggle("is-open", open);
    var t = li.querySelector("[data-mn-trigger]");
    if (t) t.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function closeAll(except) { items.forEach(function (li) { if (li !== except) setOpen(li, false); }); }
  function closeDrawer() {
    list.classList.remove("open"); burger.classList.remove("active");
    burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Ouvrir le menu");
    document.body.style.overflow = ""; document.body.classList.remove("mn-open"); closeAll();
  }

  items.forEach(function (li) {
    var trigger = li.querySelector("[data-mn-trigger]");
    trigger.addEventListener("click", function (e) {
      var mobile = mq.matches;
      var keyboard = e.detail === 0;
      if (mobile || keyboard || !canHover.matches) { var open = !li.classList.contains("is-open"); closeAll(li); setOpen(li, open); }
      else { closeAll(li); setOpen(li, true); } // clic souris pendant le survol : on garde ouvert
    });
    // Survol avec délais : traverser un voisin en diagonale ne change pas de menu, et le menu ne se ferme pas dès que la souris quitte le bouton.
    li.addEventListener("mouseenter", function () {
      if (mq.matches || !canHover.matches) return;
      clearTimeout(li._t);
      var otherOpen = items.some(function (x) { return x !== li && x.classList.contains("is-open"); });
      li._t = setTimeout(function () { closeAll(li); setOpen(li, true); }, otherOpen ? 170 : 60);
    });
    li.addEventListener("mouseleave", function () {
      if (mq.matches || !canHover.matches) return;
      clearTimeout(li._t);
      li._t = setTimeout(function () { setOpen(li, false); }, 320);
    });
    li.addEventListener("focusout", function (e) { if (!mq.matches && !li.contains(e.relatedTarget)) setOpen(li, false); });
  });

  burger.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = !list.classList.contains("open");
    list.classList.toggle("open", open); burger.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    document.body.style.overflow = open ? "hidden" : ""; document.body.classList.toggle("mn-open", open);
  });

  document.addEventListener("click", function (e) { if (!header.contains(e.target)) { closeAll(); if (mq.matches) closeDrawer(); } });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openLi = items.filter(function (li) { return li.classList.contains("is-open"); })[0];
    closeAll();
    if (mq.matches && list.classList.contains("open")) { closeDrawer(); burger.focus(); }
    else if (openLi) openLi.querySelector("[data-mn-trigger]").focus();
  });
  // Un lien du menu mobile ferme le tiroir (navigation ou ancre).
  list.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a") && mq.matches) closeDrawer(); });
  var onChange = function () { closeDrawer(); };
  if (mq.addEventListener) mq.addEventListener("change", onChange); else mq.addListener(onChange);
})();
