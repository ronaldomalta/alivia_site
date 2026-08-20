// Lista que armazenará os medicamentos
let medicamentos = [];


// Elementos da página
const form = document.getElementById("formCadastro");

const campoMedicamento = document.getElementById("medicamento");

const btnAdicionar = document.getElementById(
    "btnAdicionarMedicamento"
);

const listaMedicamentos = document.getElementById(
    "listaMedicamentos"
);


// ==============================
// ADICIONAR MEDICAMENTO
// ==============================

btnAdicionar.addEventListener("click", function () {

    const medicamento = campoMedicamento.value.trim();

    if (medicamento === "") {
        return;
    }

    medicamentos.push(medicamento);

    campoMedicamento.value = "";

    atualizarLista();

});


// Permite adicionar pressionando ENTER
campoMedicamento.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        event.preventDefault();

        btnAdicionar.click();

    }

});


// ==============================
// MOSTRAR MEDICAMENTOS
// ==============================

function atualizarLista() {

    listaMedicamentos.innerHTML = "";

    medicamentos.forEach(function (medicamento, index) {

        const item = document.createElement("div");

        item.classList.add("medicamento-item");

        item.innerHTML = `
            <span>💊 ${medicamento}</span>

            <button
                type="button"
                onclick="removerMedicamento(${index})"
            >
                Remover
            </button>
        `;

        listaMedicamentos.appendChild(item);

    });

}


// ==============================
// REMOVER MEDICAMENTO
// ==============================

function removerMedicamento(index) {

    medicamentos.splice(index, 1);

    atualizarLista();

}


// ==============================
// SALVAR CADASTRO
// ==============================

form.addEventListener("submit", function (event) {

    event.preventDefault();


    const nome = document
        .getElementById("nome")
        .value
        .trim();

    const idade = document
        .getElementById("idade")
        .value;

    const peso = document
        .getElementById("peso")
        .value;

    const queixas = document
        .getElementById("queixas")
        .value
        .trim();


    // Criando objeto do paciente
    const paciente = {

        nome: nome,

        idade: idade,

        peso: peso,

        queixas: queixas,

        medicamentos: medicamentos

    };


    // Salvando no navegador
    localStorage.setItem(
        "pacienteAlivia",
        JSON.stringify(paciente)
    );


    // Vai para o chatbot
    window.location.href = "chatbot.html";

});