
// ========================================
// 1. PESQUISAR E FILTRAR PRODUTOS
// ========================================

const campoPesquisa = document.getElementById("pesquisa");
const campoCategoria = document.getElementById("categoria");
const produtos = document.querySelectorAll(".produto");
const resultadoPesquisa = document.getElementById("resultado-pesquisa");

function filtrarProdutos() {
    // Esta função só é executada na página de produtos.
    if (!campoPesquisa || !campoCategoria) {
        return;
    }

    const texto = campoPesquisa.value.trim().toLowerCase();
    const categoriaSelecionada = campoCategoria.value;
    let encontrados = 0;

    produtos.forEach(function (produto) {
        const nome = produto.dataset.nome.toLowerCase();
        const categoria = produto.dataset.categoria;

        const correspondeNome = nome.includes(texto);

        const correspondeCategoria =
            categoriaSelecionada === "todos" ||
            categoria === categoriaSelecionada;

        const mostrar = correspondeNome && correspondeCategoria;

        produto.hidden = !mostrar;

        if (mostrar) {
            encontrados++;
        }
    });

    if (resultadoPesquisa) {
        resultadoPesquisa.textContent =
            encontrados === 0
                ? "Nenhum produto encontrado."
                : encontrados + " produto(s) encontrado(s).";
    }
}

if (campoPesquisa) {
    campoPesquisa.addEventListener("input", filtrarProdutos);
}

if (campoCategoria) {
    campoCategoria.addEventListener("change", filtrarProdutos);
}

// ========================================
// 2. CARRINHO DE COMPRAS
// ========================================

let carrinho = [];

const listaCarrinho = document.getElementById("lista-carrinho");
const quantidadeElement = document.getElementById("quantidade");
const totalElement = document.getElementById("total");
const botaoLimpar = document.getElementById("limpar-carrinho");

const formatarMeticais = new Intl.NumberFormat("pt-MZ", {
    maximumFractionDigits: 0
});

function atualizarCarrinho() {
    if (!listaCarrinho || !quantidadeElement || !totalElement) {
        return;
    }

    listaCarrinho.innerHTML = "";

    let quantidade = 0;
    let total = 0;

    if (carrinho.length === 0) {
        const itemVazio = document.createElement("li");
        itemVazio.textContent = "O carrinho está vazio.";
        listaCarrinho.appendChild(itemVazio);
    }

    carrinho.forEach(function (produto) {
        const item = document.createElement("li");

        item.textContent =
            produto.nome + " — " +
            formatarMeticais.format(produto.preco) + " MT";

        listaCarrinho.appendChild(item);

        quantidade++;
        total += produto.preco;
    });

    quantidadeElement.textContent = quantidade;
    totalElement.textContent = formatarMeticais.format(total) + " MT";
}

const botoesAdicionar = document.querySelectorAll(".adicionar");

botoesAdicionar.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const nome = botao.dataset.nome;
        const preco = Number(botao.dataset.preco);

        if (!nome || !Number.isFinite(preco) || preco < 0) {
            return;
        }

        carrinho.push({
            nome: nome,
            preco: preco
        });

        atualizarCarrinho();
    });
});

if (botaoLimpar) {
    botaoLimpar.addEventListener("click", function () {
        carrinho = [];
        atualizarCarrinho();
    });
}

// ========================================
// 3. VALIDAR O FORMULÁRIO DE CONTACTO
// ========================================

const formulario = document.getElementById("formulario-contacto");

if (formulario) {
    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoTelefone = document.getElementById("telefone");
    const campoData = document.getElementById("data");
    const campoAssunto = document.getElementById("assunto");
    const campoMensagem = document.getElementById("mensagem");
    const campoConfirmacao = document.getElementById("confirmacao");

    const mensagemErro = document.getElementById("erro-formulario");
    const mensagemSucesso = document.getElementById("sucesso-formulario");

    // Limpa mensagens antigas enquanto o utilizador escreve.
    formulario.addEventListener("input", function () {
        mensagemErro.textContent = "";
        mensagemSucesso.textContent = "";
    });

    formulario.addEventListener("change", function () {
        mensagemErro.textContent = "";
        mensagemSucesso.textContent = "";
    });

    formulario.addEventListener("submit", function (evento) {
        const erros = [];

        const nome = campoNome.value.trim();
        const email = campoEmail.value.trim();
        const telefone = campoTelefone.value.trim();
        const data = campoData.value;
        const assunto = campoAssunto.value;
        const mensagem = campoMensagem.value.trim();

        // Verificar campos obrigatórios.
        if (!nome) {
            erros.push("Preenche o nome completo.");
        }

        if (!email) {
            erros.push("Preenche o e-mail.");
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            erros.push("Introduz um endereço de e-mail válido.");
        }

        // Exigir exatamente nove algarismos.
        if (!/^[0-9]{9}$/.test(telefone)) {
            erros.push("O telefone deve ter exatamente 9 dígitos.");
        }

        if (!data) {
            erros.push("Seleciona a data pretendida.");
        }

        if (!assunto) {
            erros.push("Seleciona um assunto.");
        }

        if (!mensagem) {
            erros.push("Escreve uma mensagem.");
        }

        if (!campoConfirmacao.checked) {
            erros.push("Confirma que os dados estão corretos.");
        }

        // Só impede o envio quando existem erros.
        if (erros.length > 0) {
            evento.preventDefault();

            mensagemErro.textContent = erros.join(" ");
            mensagemSucesso.textContent = "";

            return;
        }

        // Os dados passaram na validação.
        // O envio normal do formulário continua.
        mensagemErro.textContent = "";
        mensagemSucesso.textContent =
            "Validação concluída. O formulário será enviado.";

        // ALTERAR AQUI:
        // Configura um servidor ou serviço de formulários
        // se quiseres receber as mensagens de verdade.
    });

    formulario.addEventListener("reset", function () {
        mensagemErro.textContent = "";
        mensagemSucesso.textContent = "";
    });
}
