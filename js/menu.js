let btn = document.getElementById("btnMenu");
let menu = document.getElementById("menu");

btn.addEventListener("click", () => {
    menu.classList.toggle("menu-activo");
});