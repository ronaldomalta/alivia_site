// ==============================
// DARK MODE - ALIVIA
// ==============================

const temaSalvo = localStorage.getItem("temaAlivia");

// Aplica o tema salvo assim que a página carrega
if (temaSalvo === "dark") {
    document.body.classList.add("dark-mode");
}


// Espera a página carregar
document.addEventListener("DOMContentLoaded", function () {

    const btnTema = document.getElementById("btnTema");

    if (!btnTema) {
        return;
    }

    atualizarIconeTema();


    btnTema.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("temaAlivia", "dark");

        } else {

            localStorage.setItem("temaAlivia", "light");

        }

        atualizarIconeTema();

    });


    function atualizarIconeTema() {

        if (document.body.classList.contains("dark-mode")) {

            btnTema.textContent = "☀️";
            btnTema.title = "Ativar modo claro";

        } else {

            btnTema.textContent = "🌙";
            btnTema.title = "Ativar modo escuro";

        }

    }

});