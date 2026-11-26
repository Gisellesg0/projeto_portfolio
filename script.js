
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

const themeToggle = document.querySelector("#themeToggle");


menuButton.addEventListener("click", () => {

    const aberto = navLinks.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", aberto);

    menuButton.textContent = aberto ? "✕" : "☰";

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    });

});


function aplicarTema(tema) {

    document.body.classList.toggle(
        "light-theme",
        tema === "claro"
    );

    themeToggle.textContent =
        tema === "claro" ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        tema === "claro"
            ? "Ativar modo escuro"
            : "Ativar modo claro"
    );

    localStorage.setItem("tema", tema);

}


const temaSalvo = localStorage.getItem("tema") || "escuro";

aplicarTema(temaSalvo);


themeToggle.addEventListener("click", () => {

    const temaAtual =
        document.body.classList.contains("light-theme")
            ? "claro"
            : "escuro";

    const novoTema =
        temaAtual === "escuro" ? "claro" : "escuro";

    aplicarTema(novoTema);

});
