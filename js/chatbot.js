// ==========================================
// DADOS DO PACIENTE
// ==========================================

const dadosSalvos = localStorage.getItem("pacienteAlivia");

let paciente = dadosSalvos
    ? JSON.parse(dadosSalvos)
    : null;


// ==========================================
// ELEMENTOS
// ==========================================

const mensagens = document.getElementById("mensagens");
const mensagemInput = document.getElementById("mensagemInput");
const btnEnviar = document.getElementById("btnEnviar");


// ==========================================
// CONTEXTO DA CONVERSA
// ==========================================

let contexto = {
    assunto: null,
    etapa: null,
    localDor: null,
    tempoDor: null
};


// ==========================================
// ADICIONAR MENSAGEM
// ==========================================

function adicionarMensagem(texto, tipo) {

    const mensagem = document.createElement("div");

    mensagem.classList.add(
        "mensagem",
        tipo === "usuario"
            ? "mensagem-usuario"
            : "mensagem-alivia"
    );

    const balao = document.createElement("div");

    balao.classList.add("balao");

    balao.textContent = texto;

    mensagem.appendChild(balao);

    mensagens.appendChild(mensagem);

    mensagens.scrollTop = mensagens.scrollHeight;
}


// ==========================================
// DIGITANDO
// ==========================================

function mostrarDigitando() {

    const container = document.createElement("div");

    container.classList.add(
        "mensagem",
        "mensagem-alivia"
    );

    container.id = "digitando";

    container.innerHTML = `
        <div class="digitando">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    mensagens.appendChild(container);

    mensagens.scrollTop = mensagens.scrollHeight;
}


function removerDigitando() {

    const digitando = document.getElementById("digitando");

    if (digitando) {
        digitando.remove();
    }
}


// ==========================================
// NORMALIZAR TEXTO
// ==========================================

function normalizarTexto(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

}


// ==========================================
// VERIFICAR PALAVRA INTEIRA
// ==========================================

function contemPalavra(texto, palavra) {

    const palavras = texto
        .replace(/[^\w\s]/g, "")
        .split(/\s+/);

    return palavras.includes(palavra);

}


// ==========================================
// GERAR RESPOSTA
// ==========================================

function gerarResposta(textoOriginal) {

    const mensagem = normalizarTexto(textoOriginal);


    // ======================================
    // CONTEXTO: LOCAL DA DOR
    // ======================================

    if (
        contexto.assunto === "dor" &&
        contexto.etapa === "local"
    ) {

        contexto.localDor = textoOriginal;

        contexto.etapa = "tempo";

        return (
            "Entendi. E há quanto tempo você sente esse desconforto em " +
            contexto.localDor +
            "?"
        );

    }


    // ======================================
    // CONTEXTO: TEMPO DA DOR
    // ======================================

    if (
        contexto.assunto === "dor" &&
        contexto.etapa === "tempo"
    ) {

        contexto.tempoDor = textoOriginal;

        contexto.etapa = "melhoraPiora";

        return (
            "Certo. Você sente isso há " +
            contexto.tempoDor +
            ". Existe alguma coisa que melhora ou piora o desconforto?"
        );

    }


    // ======================================
    // CONTEXTO: O QUE MELHORA OU PIORA
    // ======================================

    if (
        contexto.assunto === "dor" &&
        contexto.etapa === "melhoraPiora"
    ) {

        contexto.etapa = null;

        return (
            "Obrigado pelas informações. Registrei que o desconforto é em " +
            contexto.localDor +
            ", começou há " +
            contexto.tempoDor +
            " e você relatou: \"" +
            textoOriginal +
            "\". Essas informações podem ser úteis durante uma avaliação profissional."
        );

    }


    // ======================================
    // SAUDAÇÕES
    // ======================================

    if (
        contemPalavra(mensagem, "oi") ||
        contemPalavra(mensagem, "ola") ||
        mensagem === "bom dia" ||
        mensagem === "boa tarde" ||
        mensagem === "boa noite"
    ) {

        return "Olá! Como posso ajudar você hoje?";

    }


    // ======================================
    // DOR
    // ======================================

    if (
        contemPalavra(mensagem, "dor") ||
        mensagem.includes("doendo") ||
        mensagem.includes("doi")
    ) {

        contexto.assunto = "dor";


        // Detecta alguns locais automaticamente

        if (
            mensagem.includes("dente") ||
            mensagem.includes("dentes")
        ) {

            contexto.localDor = "seus dentes";

            contexto.etapa = "tempo";

            return "Entendi. Há quanto tempo você está sentindo essa dor nos dentes?";

        }


        if (mensagem.includes("cabeca")) {

            contexto.localDor = "sua cabeça";

            contexto.etapa = "tempo";

            return "Entendi. Há quanto tempo você está sentindo essa dor de cabeça?";

        }


        if (mensagem.includes("mandibula")) {

            contexto.localDor = "sua mandíbula";

            contexto.etapa = "tempo";

            return "Entendi. Há quanto tempo você sente essa dor na mandíbula?";

        }


        contexto.etapa = "local";

        return "Entendi. Onde exatamente você está sentindo essa dor?";

    }


    // ======================================
    // MEDICAMENTOS
    // ======================================

    if (
        mensagem.includes("medicamento") ||
        mensagem.includes("remedio")
    ) {

        if (
            paciente &&
            paciente.medicamentos &&
            paciente.medicamentos.length > 0
        ) {

            return (
                "No seu cadastro você informou o uso de: " +
                paciente.medicamentos.join(", ") +
                ". Caso tenha ocorrido alguma mudança, informe ao profissional responsável."
            );

        }

        return (
            "Você não informou medicamentos no cadastro. " +
            "Caso utilize algum medicamento, essa informação pode ser importante durante o atendimento."
        );

    }


    // ======================================
    // ODONTOLOGIA
    // ======================================

    if (
        mensagem.includes("dente") ||
        mensagem.includes("dentista") ||
        mensagem.includes("odont") ||
        mensagem.includes("mandibula") ||
        mensagem.includes("gengiva")
    ) {

        return (
            "Questões relacionadas aos dentes, gengiva ou mandíbula devem ser avaliadas por um profissional de odontologia. " +
            "Você pode me explicar melhor o que está sentindo?"
        );

    }


    // ======================================
    // FEBRE
    // ======================================

    if (
        mensagem.includes("febre") ||
        mensagem.includes("temperatura")
    ) {

        return (
            "Entendi. Você sabe informar sua temperatura e há quanto tempo percebe a febre?"
        );

    }


    // ======================================
    // NÁUSEA
    // ======================================

    if (
        mensagem.includes("nausea") ||
        mensagem.includes("enjoo")
    ) {

        return (
            "Entendi. Há quanto tempo você está sentindo esse enjoo? " +
            "Percebe se ele acontece após alimentação ou uso de algum medicamento?"
        );

    }


    // ======================================
    // ALERGIA
    // ======================================

    if (
        mensagem.includes("alergia") ||
        mensagem.includes("alergico")
    ) {

        return (
            "Informações sobre alergias são importantes. " +
            "Você sabe informar qual medicamento, alimento ou substância pode estar relacionado?"
        );

    }


    // ======================================
    // CADASTRO
    // ======================================

    if (
        mensagem.includes("minha queixa") ||
        mensagem.includes("meu cadastro")
    ) {

        if (paciente) {

            return (
                "No seu cadastro, sua principal queixa foi: " +
                paciente.queixas
            );

        }

        return "Não encontrei um cadastro salvo neste navegador.";

    }


    // ======================================
    // AGRADECIMENTO
    // ======================================

    if (
        contemPalavra(mensagem, "obrigado") ||
        contemPalavra(mensagem, "obrigada") ||
        contemPalavra(mensagem, "valeu")
    ) {

        return "Por nada! Se precisar registrar outra informação, estou por aqui.";

    }


    // ======================================
    // RESPOSTA PADRÃO
    // ======================================

    return (
        "Entendi. Pode me explicar um pouco mais sobre isso? " +
        "Vou tentar organizar essas informações para você."
    );

}


// ==========================================
// ENVIAR MENSAGEM
// ==========================================

function enviarMensagem() {

    const texto = mensagemInput.value.trim();

    if (texto === "") {
        return;
    }

    adicionarMensagem(texto, "usuario");

    mensagemInput.value = "";

    mostrarDigitando();

    setTimeout(function () {

        removerDigitando();

        const resposta = gerarResposta(texto);

        adicionarMensagem(resposta, "alivia");

    }, 650);

}


// ==========================================
// BOTÃO ENVIAR
// ==========================================

btnEnviar.addEventListener("click", enviarMensagem);


// ==========================================
// ENTER
// ==========================================

mensagemInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            enviarMensagem();

        }

    }
);


// ==========================================
// SUGESTÕES
// ==========================================

function usarSugestao(texto) {

    mensagemInput.value = texto;

    enviarMensagem();

}


// ==========================================
// MENSAGEM INICIAL
// ==========================================

window.addEventListener(
    "DOMContentLoaded",
    function () {

        let primeiroNome = "";

        if (paciente && paciente.nome) {

            primeiroNome = paciente.nome
                .trim()
                .split(" ")[0];

        }


        setTimeout(function () {

            if (primeiroNome) {

                adicionarMensagem(
                    "Olá, " +
                    primeiroNome +
                    "! 👋 Eu sou o assistente Alivia. Como você está se sentindo hoje?",
                    "alivia"
                );

            } else {

                adicionarMensagem(
                    "Olá! 👋 Eu sou o assistente Alivia. Como posso ajudar você hoje?",
                    "alivia"
                );

            }

        }, 300);

    }
);