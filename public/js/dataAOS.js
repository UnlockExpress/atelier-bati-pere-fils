// Animations au défilement (AOS). Si la bibliothèque n'est pas chargée, la page reste simplement sans animation.
(function () {
  if (typeof window.AOS === "undefined") return;
  window.AOS.init({
    duration: 800,
    offset: 120,
    // Respecte « réduire les animations » du système
    disable: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
})();
