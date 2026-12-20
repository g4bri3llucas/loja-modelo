// ===== HOME: DESENHA OS CARDS =====
// Os dados (maisVendidos, ultimaChance) e as funções de preço
// vêm de produtos.js, que é carregado antes deste arquivo.

// ALTERADO: o card agora leva para a página do produto.
// A imagem, o nome e o botão são links para produto.html?id=NUMERO.
function criarCard(produto) {
  const precoPromo = precoComDesconto(produto);
  const link = `produto.html?id=${produto.id}`;

  return `
    <article class="card">
      <a href="${link}">
        <div class="card-imagem" style="background: ${produto.cor};">
          <span class="etiqueta-desconto">-30%</span>
        </div>
      </a>
      <h3 class="card-nome"><a href="${link}">${produto.nome}</a></h3>
      <p class="precos">
        <span class="preco-antigo">${formatarPreco(produto.preco)}</span>
        <span class="preco-novo">${formatarPreco(precoPromo)}</span>
      </p>
      <a href="${link}" class="botao botao-card">Comprar</a>
    </article>
  `;
}

function renderizar(lista, idContainer) {
  const container = document.getElementById(idContainer);
  container.innerHTML = lista.map(criarCard).join("");
}

renderizar(maisVendidos, "grid-mais-vendidos");
renderizar(ultimaChance, "grid-ultima-chance");
