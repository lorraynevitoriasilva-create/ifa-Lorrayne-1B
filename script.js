
const perguntas = [
    {
        pergunta: "Qual é a unidade básica da vida?",
        opcoes: ["Órgão", "Célula", "Tecido", "Sistema"],
        correta: 1
    },
    {
        pergunta: "Qual organela participa da produção de ATP?",
        opcoes: ["Lisossomo", "Ribossomo", "Mitocôndria", "Núcleo"],
        correta: 2
    },
    {
        pergunta: "Qual estrutura armazena o DNA nas células eucariontes?",
        opcoes: ["Núcleo", "Membrana", "Citoplasma", "Lisossomo"],
        correta: 0
    },
    {
        pergunta: "Qual estrutura realiza a fotossíntese?",
        opcoes: ["Mitocôndria", "Cloroplasto", "Ribossomo", "Lisossomo"],
        correta: 1
    },
    {
        pergunta: "Qual célula não possui núcleo delimitado por membrana?",
        opcoes: ["Animal", "Vegetal", "Eucarionte", "Procarionte"],
        correta: 3
    }
];

let indice = 0;
let pontos = 0;
let respondida = false;

function iniciarQuiz() {
    indice = 0;
    pontos = 0;
    respondida = false;

    document.getElementById("botaoQuiz").style.display = "none";

    mostrarPergunta();
}

function mostrarPergunta() {
    respondida = false;

    const atual = perguntas[indice];

    document.getElementById("pergunta").textContent =
        `Pergunta ${indice + 1} de ${perguntas.length}: ${atual.pergunta}`;

    document.getElementById("resultado").textContent = "";

    const opcoes = document.getElementById("opcoes");
    opcoes.innerHTML = "";

    atual.opcoes.forEach((opcao, i) => {
        const botao = document.createElement("button");

        botao.textContent = opcao;
        botao.onclick = () => verificarResposta(i);

        opcoes.appendChild(botao);
    });
}

function verificarResposta(escolha) {
    if (respondida) return;

    respondida = true;

    const correta = perguntas[indice].correta;
    const botoes = document.querySelectorAll("#opcoes button");

    botoes.forEach((botao, i) => {
        botao.disabled = true;

        if (i === correta) {
            botao.style.background = "#a7f3d0";
        }

        if (i === escolha && escolha !== correta) {
            botao.style.background = "#fecaca";
        }
    });

    if (escolha === correta) {
        pontos++;
        document.getElementById("resultado").textContent =
            "✅ Muito bem! Resposta correta!";
    } else {
        document.getElementById("resultado").textContent =
            "❌ Resposta incorreta. Tente aprender com o erro!";
    }

    const proximo = document.createElement("button");
    proximo.textContent = indice === perguntas.length - 1
        ? "Ver resultado"
        : "Próxima pergunta";

    proximo.id = "botaoQuiz";
    proximo.onclick = proximaPergunta;

    document.getElementById("opcoes").appendChild(proximo);
}

function proximaPergunta() {
    indice++;

    if (indice < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    document.getElementById("pergunta").textContent =
        "🎉 Quiz finalizado!";

    document.getElementById("opcoes").innerHTML = "";

    document.getElementById("resultado").textContent =
        `Você acertou ${pontos} de ${perguntas.length} perguntas!`;

    const botao = document.getElementById("botaoQuiz");
    botao.textContent = "Jogar novamente";
    botao.style.display = "inline-block";
    botao.onclick = iniciarQuiz;
}
