
// Ano automático no rodapé
document.getElementById("year").textContent =
    new Date().getFullYear();


// FILTRO DO PORTFÓLIO
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        portfolioItems.forEach(item => {

            const category = item.dataset.category;

            if (filter === "all" || filter === category) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });

    });

});


// FECHAR MENU MOBILE AO CLICAR EM UM LINK
const menuLinks = document.querySelectorAll(".navbar-nav .nav-link");
const menu = document.getElementById("menu");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (menu.classList.contains("show")) {

            const bootstrapCollapse =
                bootstrap.Collapse.getOrCreateInstance(menu);

            bootstrapCollapse.hide();

        }

    });

});


// EFEITO DE SOMBRA NA NAVBAR
window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 5px 20px #59443815";
    } else {
        navbar.style.boxShadow = "none";
    }

});