// Header scroll
window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 100);
});


/*BUTTON DE NAVIGUATION*/
// Scroll vers le bas (vers la prochaine section)
document.getElementById("scroll-down").addEventListener("click", () => {
    window.scrollBy({
        top: window.innerHeight,
        behavior: "smooth"
    });
});

// Scroll vers le haut
document.getElementById("scroll-up").addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Affichage intelligent du bouton "up"
window.addEventListener("scroll", () => {
    const upBtn = document.getElementById("scroll-up");

    if (window.scrollY > 300) {
        upBtn.classList.add("show");
    } else {
        upBtn.classList.remove("show");
    }
});


