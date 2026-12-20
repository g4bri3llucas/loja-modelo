// ===== NOVO: DADOS DOS PRODUTOS =====
// Cada produto é um objeto com id, nome, preço original e uma cor.
// A cor serve de "foto provisória". Depois trocamos por imagens reais.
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

// Desconto aplicado em todo o site (0.30 = 30%).
// Combina com a faixa promocional "30% OFF" do topo.
const DESCONTO = 0.30;

// ===== NOVO: FUNÇÃO QUE FORMATA PREÇO =====
// Transforma 389.9 em "R$ 389,90".
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// ===== NOVO: FUNÇÃO QUE MONTA O HTML DE UM CARD =====
// Recebe um produto e devolve o texto HTML do card dele.
function criarCard(produto) {
  const precoPromo = produto.preco * (1 - DESCONTO); // calcula o preço com desconto

  // Crase (`) permite escrever HTML em várias linhas e usar ${...} para inserir valores.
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

// ===== NOVO: FUNÇÃO QUE DESENHA UMA LISTA NA TELA =====
// lista: o array de produtos | idContainer: o id do bloco onde os cards vão entrar
function renderizar(lista, idContainer) {
  const container = document.getElementById(idContainer); // acha o bloco no HTML
  // map transforma cada produto em um card; join junta tudo num texto só
  container.innerHTML = lista.map(criarCard).join("");
}

// ===== NOVO: EXECUTA =====
renderizar(maisVendidos, "grid-mais-vendidos");
renderizar(ultimaChance, "grid-ultima-chance");
