// ===== PÁGINA DO PRODUTO =====

// 1) Descobre qual produto mostrar lendo o "?id=3" da URL.
const parametros = new URLSearchParams(window.location.search);
const idProduto = Number(parametros.get("id"));
const produto = buscarProduto(idProduto);

const area = document.getElementById("produto-detalhe");

// Guarda o tamanho que o cliente clicou. null = ainda não escolheu.
let tamanhoSelecionado = null;

// 2) Se o id não existir (ex.: produto.html?id=999), mostra uma mensagem amigável.
if (!produto) {
  area.innerHTML = `
    <p class="produto-erro">
      Produto não encontrado. <a href="index.html">Voltar para a loja</a>
    </p>
  `;
} else {
  montarPagina();
}

// 3) Monta o HTML do produto.
function montarPagina() {
  document.title = produto.nome + " | Loja Modelo"; // muda o título da aba

  // Um botão para cada tamanho da lista TAMANHOS.
  const botoesTamanho = TAMANHOS.map(t =>
    `<button class="btn-tamanho" data-tam="${t}">${t}</button>`
  ).join("");

  const precoPromo = precoComDesconto(produto);
  const parcela = precoPromo / 4; // 4x sem juros, como diz a faixa do topo

  area.innerHTML = `
    <div class="produto-layout">
      <div class="produto-imagem" style="background: ${produto.cor};">
        <span class="etiqueta-desconto">-30%</span>
      </div>

      <div class="produto-info">
        <h1>${produto.nome}</h1>

        <p class="produto-precos">
          <span class="preco-antigo">${formatarPreco(produto.preco)}</span>
          <span class="preco-novo">${formatarPreco(precoPromo)}</span>
        </p>
        <p class="produto-parcelas">ou 4x de ${formatarPreco(parcela)} sem juros</p>

        <p class="produto-descricao">
          Modelagem larga e confortável, tecido resistente e acabamento de qualidade.
          Texto de exemplo: o cliente troca pela descrição real de cada peça.
        </p>

        <p class="tamanhos-titulo">Tamanho</p>
        <div class="lista-tamanhos" id="lista-tamanhos">${botoesTamanho}</div>
        <p class="aviso-tamanho" id="aviso-tamanho"></p>

        <button class="botao botao-grande" id="btn-adicionar">Adicionar ao carrinho</button>
      </div>
    </div>
  `;

  ligarEventos();
}

// 4) Liga os cliques da página.
function ligarEventos() {
  const lista = document.getElementById("lista-tamanhos");
  const aviso = document.getElementById("aviso-tamanho");

  // Clique em um tamanho: marca ele e desmarca os outros.
  lista.addEventListener("click", function (evento) {
    const botao = evento.target.closest(".btn-tamanho");
    if (!botao) return;

    // tira a marcação de todos...
    lista.querySelectorAll(".btn-tamanho").forEach(b => b.classList.remove("selecionado"));
    // ...e marca só o clicado
    botao.classList.add("selecionado");

    tamanhoSelecionado = botao.dataset.tam;
    aviso.textContent = ""; // apaga o aviso de erro, se estava aparecendo
  });

  // Clique em "Adicionar ao carrinho".
  document.getElementById("btn-adicionar").addEventListener("click", function () {
    if (!tamanhoSelecionado) {
      aviso.textContent = "Selecione um tamanho para continuar.";
      return; // para aqui: não adiciona nada
    }
    adicionarAoCarrinho(produto.id, tamanhoSelecionado);
    abrirCarrinho();
  });
}
