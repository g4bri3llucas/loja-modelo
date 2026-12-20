// ===== DADOS DOS PRODUTOS =====
const maisVendidos = [
  { id: 1, nome: "Jeans Baggy Azul",   preco: 389.90, cor: "#3b5b7a" },
  { id: 2, nome: "Jeans Baggy Preto",  preco: 399.90, cor: "#1f1f1f" },
  { id: 3, nome: "Jeans Baggy Cinza",  preco: 389.90, cor: "#7d7d7d" },
  { id: 4, nome: "Jeans Baggy Claro",  preco: 409.90, cor: "#8fb0cc" },
  { id: 5, nome: "Cargo Baggy Verde",  preco: 419.90, cor: "#4f6b4a" },
  { id: 6, nome: "Jeans Baggy Areia",  preco: 389.90, cor: "#c9b896" }
];

const ultimaChance = [
  { id: 7,  nome: "Carpenter Preta",     preco: 419.90, cor: "#2a2a2a" },
  { id: 8,  nome: "Baggy Grafite",       preco: 399.90, cor: "#4a4f55" },
  { id: 9,  nome: "Baggy Tempestade",    preco: 389.90, cor: "#5c6b7a" },
  { id: 10, nome: "Baggy Pedra",         preco: 389.90, cor: "#a39e93" },
  { id: 11, nome: "Baggy Floresta",      preco: 409.90, cor: "#35523a" },
  { id: 12, nome: "Baggy Vinho",         preco: 399.90, cor: "#6e2b3a" }
];

// NOVO: junta as duas listas numa só, para achar qualquer produto pelo id
const todosProdutos = [...maisVendidos, ...ultimaChance];

const DESCONTO = 0.30;

// ===== FUNÇÕES DE PREÇO =====
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// NOVO: calcula o preço já com desconto (antes essa conta ficava dentro do criarCard)
function precoComDesconto(produto) {
  return produto.preco * (1 - DESCONTO);
}

// ===== CARDS DE PRODUTO =====
function criarCard(produto) {
  const precoPromo = precoComDesconto(produto); // ALTERADO: usa a função nova

  return `
    <article class="card">
      <div class="card-imagem" style="background: ${produto.cor};">
        <span class="etiqueta-desconto">-30%</span>
      </div>
      <h3 class="card-nome">${produto.nome}</h3>
      <p class="precos">
        <span class="preco-antigo">${formatarPreco(produto.preco)}</span>
        <span class="preco-novo">${formatarPreco(precoPromo)}</span>
      </p>
      <button class="botao botao-card" data-id="${produto.id}">Comprar</button>
    </article>
  `;
}

function renderizar(lista, idContainer) {
  const container = document.getElementById(idContainer);
  container.innerHTML = lista.map(criarCard).join("");
}

// ===== NOVO: CARRINHO =====

// O carrinho é uma lista de objetos { id, qtd }.
// Guardamos só o id e a quantidade; nome e preço vêm da lista de produtos.
let carrinho = [];

// Lê o carrinho salvo no navegador (localStorage), se existir.
// O try/catch evita erro caso o navegador bloqueie o armazenamento.
function carregarCarrinho() {
  try {
    const salvo = localStorage.getItem("carrinho");
    carrinho = salvo ? JSON.parse(salvo) : [];
  } catch (erro) {
    carrinho = [];
  }
}

// Salva o carrinho no navegador, para não perder ao recarregar a página.
function salvarCarrinho() {
  try {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  } catch (erro) {
    // se não der para salvar, o carrinho continua funcionando só na página aberta
  }
}

// Adiciona 1 unidade do produto. Se já estiver no carrinho, aumenta a quantidade.
function adicionarAoCarrinho(id) {
  const item = carrinho.find(i => i.id === id); // procura o item no carrinho
  if (item) {
    item.qtd += 1;
  } else {
    carrinho.push({ id: id, qtd: 1 });
  }
  atualizarCarrinho();
}

// Soma (+1) ou subtrai (-1) a quantidade. Se chegar a zero, remove o item.
function alterarQuantidade(id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) {
    removerDoCarrinho(id);
  } else {
    atualizarCarrinho();
  }
}

// Tira o item do carrinho. filter mantém só os itens com id diferente.
function removerDoCarrinho(id) {
  carrinho = carrinho.filter(i => i.id !== id);
  atualizarCarrinho();
}

// Calcula o total: soma (preço com desconto x quantidade) de cada item.
function calcularTotal() {
  return carrinho.reduce((soma, item) => {
    const produto = todosProdutos.find(p => p.id === item.id);
    return soma + precoComDesconto(produto) * item.qtd;
  }, 0);
}

// Soma todas as quantidades, para mostrar no cabeçalho.
function contarItens() {
  return carrinho.reduce((soma, item) => soma + item.qtd, 0);
}

// Monta o HTML de uma linha do carrinho.
function criarItemCarrinho(item) {
  const produto = todosProdutos.find(p => p.id === item.id);
  return `
    <div class="item-carrinho">
      <div class="item-cor" style="background: ${produto.cor};"></div>
      <div class="item-info">
        <p class="item-nome">${produto.nome}</p>
        <p class="item-preco">${formatarPreco(precoComDesconto(produto))}</p>
        <div class="item-quantidade">
          <button data-acao="menos" data-id="${produto.id}">−</button>
          <span>${item.qtd}</span>
          <button data-acao="mais" data-id="${produto.id}">+</button>
        </div>
      </div>
      <button class="item-remover" data-acao="remover" data-id="${produto.id}" aria-label="Remover">✕</button>
    </div>
  `;
}

// Redesenha tudo que depende do carrinho: lista, total, contador e armazenamento.
function atualizarCarrinho() {
  const area = document.getElementById("carrinho-itens");

  if (carrinho.length === 0) {
    area.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
  } else {
    area.innerHTML = carrinho.map(criarItemCarrinho).join("");
  }

  document.getElementById("carrinho-total").textContent = formatarPreco(calcularTotal());
  document.getElementById("contador-carrinho").textContent = contarItens();
  salvarCarrinho();
}

// Abrir e fechar o painel: adiciona/remove a classe "ativo" (o CSS faz o resto).
function abrirCarrinho() {
  document.getElementById("carrinho-painel").classList.add("ativo");
  document.getElementById("overlay").classList.add("ativo");
}

function fecharCarrinho() {
  document.getElementById("carrinho-painel").classList.remove("ativo");
  document.getElementById("overlay").classList.remove("ativo");
}

// ===== NOVO: EVENTOS (cliques) =====

// Clique em "Comprar" nos cards.
// Usamos UM único ouvinte no documento inteiro ("delegação de eventos"):
// em vez de ligar um clique em cada botão, olhamos onde o clique aconteceu.
document.addEventListener("click", function (evento) {
  const botaoComprar = evento.target.closest(".botao-card");
  if (botaoComprar) {
    adicionarAoCarrinho(Number(botaoComprar.dataset.id)); // dataset.id vem como texto, Number converte
    abrirCarrinho();
  }
});

// Clique nos botões de dentro do carrinho (+, −, remover).
document.getElementById("carrinho-itens").addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const acao = botao.dataset.acao;

  if (acao === "mais") alterarQuantidade(id, 1);
  if (acao === "menos") alterarQuantidade(id, -1);
  if (acao === "remover") removerDoCarrinho(id);
});

// Abrir o carrinho pelo link do cabeçalho.
document.getElementById("btn-carrinho").addEventListener("click", function (evento) {
  evento.preventDefault(); // impede o link "#" de rolar a página para o topo
  abrirCarrinho();
});

// Fechar pelo botão ✕ e clicando no fundo escuro.
document.getElementById("fechar-carrinho").addEventListener("click", fecharCarrinho);
document.getElementById("overlay").addEventListener("click", fecharCarrinho);

// ===== INICIALIZAÇÃO =====
renderizar(maisVendidos, "grid-mais-vendidos");
renderizar(ultimaChance, "grid-ultima-chance");
carregarCarrinho();      // NOVO: recupera o carrinho salvo
atualizarCarrinho();     // NOVO: desenha o carrinho na tela
