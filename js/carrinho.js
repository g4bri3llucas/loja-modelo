// ===== CARRINHO (usado por todas as páginas) =====
// Cada item é { id, tamanho, qtd }.
// O mesmo produto em tamanhos diferentes vira linhas diferentes.
let carrinho = [];

// NOVO: cria o HTML do painel e coloca no final do <body>.
// Assim index.html e produto.html não precisam repetir esse bloco.
function injetarCarrinho() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="overlay" id="overlay"></div>

    <aside class="carrinho-painel" id="carrinho-painel">
      <div class="carrinho-topo">
        <h2>Seu carrinho</h2>
        <button class="fechar" id="fechar-carrinho" aria-label="Fechar carrinho">✕</button>
      </div>

      <div class="carrinho-itens" id="carrinho-itens"></div>

      <div class="carrinho-rodape">
        <p class="carrinho-total">Total: <strong id="carrinho-total">R$ 0,00</strong></p>
        <!-- Na etapa 6 entra aqui o botão "Finalizar pelo WhatsApp" -->
      </div>
    </aside>
  `);
}

// Lê o carrinho salvo no navegador.
function carregarCarrinho() {
  try {
    const salvo = localStorage.getItem("carrinho");
    const lista = salvo ? JSON.parse(salvo) : [];
    // ALTERADO: descarta itens antigos (da etapa 4) que não têm tamanho
    // ou cujo produto não existe mais.
    carrinho = lista.filter(i => i.tamanho && buscarProduto(i.id));
  } catch (erro) {
    carrinho = [];
  }
}

function salvarCarrinho() {
  try {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  } catch (erro) {
    // se não der para salvar, o carrinho segue funcionando só na página aberta
  }
}

// NOVO: procura o item que tenha o mesmo produto E o mesmo tamanho.
function acharItem(id, tamanho) {
  return carrinho.find(i => i.id === id && i.tamanho === tamanho);
}

// ALTERADO: agora recebe também o tamanho.
function adicionarAoCarrinho(id, tamanho) {
  const item = acharItem(id, tamanho);
  if (item) {
    item.qtd += 1;
  } else {
    carrinho.push({ id: id, tamanho: tamanho, qtd: 1 });
  }
  atualizarCarrinho();
}

// ALTERADO: recebe o tamanho para mexer na linha certa.
function alterarQuantidade(id, tamanho, delta) {
  const item = acharItem(id, tamanho);
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) {
    removerDoCarrinho(id, tamanho);
  } else {
    atualizarCarrinho();
  }
}

// ALTERADO: remove só a linha com aquele produto e aquele tamanho.
function removerDoCarrinho(id, tamanho) {
  carrinho = carrinho.filter(i => !(i.id === id && i.tamanho === tamanho));
  atualizarCarrinho();
}

function calcularTotal() {
  return carrinho.reduce((soma, item) => {
    const produto = buscarProduto(item.id);
    return soma + precoComDesconto(produto) * item.qtd;
  }, 0);
}

function contarItens() {
  return carrinho.reduce((soma, item) => soma + item.qtd, 0);
}

// ALTERADO: mostra o tamanho no nome e guarda o tamanho nos botões (data-tam).
function criarItemCarrinho(item) {
  const produto = buscarProduto(item.id);
  return `
    <div class="item-carrinho">
      <div class="item-cor" style="background: ${produto.cor};"></div>
      <div class="item-info">
        <p class="item-nome">${produto.nome} (Tam. ${item.tamanho})</p>
        <p class="item-preco">${formatarPreco(precoComDesconto(produto))}</p>
        <div class="item-quantidade">
          <button data-acao="menos" data-id="${produto.id}" data-tam="${item.tamanho}">−</button>
          <span>${item.qtd}</span>
          <button data-acao="mais" data-id="${produto.id}" data-tam="${item.tamanho}">+</button>
        </div>
      </div>
      <button class="item-remover" data-acao="remover" data-id="${produto.id}" data-tam="${item.tamanho}" aria-label="Remover">✕</button>
    </div>
  `;
}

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

function abrirCarrinho() {
  document.getElementById("carrinho-painel").classList.add("ativo");
  document.getElementById("overlay").classList.add("ativo");
}

function fecharCarrinho() {
  document.getElementById("carrinho-painel").classList.remove("ativo");
  document.getElementById("overlay").classList.remove("ativo");
}

// ===== INICIALIZAÇÃO DO CARRINHO =====
// Esta ordem importa: primeiro cria o painel, depois liga os cliques nele.
injetarCarrinho();

// Cliques dentro do carrinho (+, −, remover).
document.getElementById("carrinho-itens").addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const tamanho = botao.dataset.tam;   // NOVO: lê o tamanho do botão
  const acao = botao.dataset.acao;

  if (acao === "mais") alterarQuantidade(id, tamanho, 1);
  if (acao === "menos") alterarQuantidade(id, tamanho, -1);
  if (acao === "remover") removerDoCarrinho(id, tamanho);
});

// Abrir pelo link "Carrinho" do cabeçalho.
document.getElementById("btn-carrinho").addEventListener("click", function (evento) {
  evento.preventDefault();
  abrirCarrinho();
});

// Fechar pelo ✕ e pelo fundo escuro.
document.getElementById("fechar-carrinho").addEventListener("click", fecharCarrinho);
document.getElementById("overlay").addEventListener("click", fecharCarrinho);

carregarCarrinho();
atualizarCarrinho();
