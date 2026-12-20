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

const todosProdutos = [...maisVendidos, ...ultimaChance];

const TAMANHOS = ["38", "40", "42", "44", "46"];

const DESCONTO = 0.30;

// ===== FUNÇÕES DE PREÇO =====
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function precoComDesconto(produto) {
  return produto.preco * (1 - DESCONTO);
}

function buscarProduto(id) {
  return todosProdutos.find(p => p.id === id);
}

// ===== NOVO: IMAGENS =====

// Caminho da foto do produto. Convenção: img/produtos/ID.jpg
// Exemplo: o produto de id 3 usa img/produtos/3.jpg
function imagemDoProduto(produto) {
  return `img/produtos/${produto.id}.jpg`;
}

// Devolve o valor do "background" do produto: a foto por cima e a cor por baixo.
// Em CSS, quando há vários fundos separados por vírgula, o primeiro fica na frente.
// Se a foto não existir, a cor aparece no lugar, então o site nunca fica com buraco.
// "center / cover" centraliza a foto e faz ela preencher o espaço sem distorcer.
function fundoProduto(produto) {
  return `url('${imagemDoProduto(produto)}') center / cover no-repeat, ${produto.cor}`;
}
