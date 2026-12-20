// ===== CONFIGURAÇÃO =====
// Formato: 55 (Brasil) + DDD + número, só dígitos. ESTE É UM NÚMERO FALSO DE EXEMPLO.
// Mantenha aqui o valor que você já estava usando.
const NUMERO_WHATSAPP = "5562999999999";

// ===== CARRINHO (usado por todas as páginas) =====
// Cada item é { id, tamanho, qtd }.
let carrinho = [];

// Cria o HTML do painel e coloca no final do <body>.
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
        <button class="botao-whatsapp" id="btn-finalizar">Finalizar pelo WhatsApp</button>
      </div>
    </aside>
  `);
}

function carregarCarrinho() {
  try {
    const salvo = localStorage.getItem("carrinho");
    const lista = salvo ? JSON.parse(salvo) : [];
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

function acharItem(id, tamanho) {
  return carrinho.find(i => i.id === id && i.tamanho === tamanho);
}

function adicionarAoCarrinho(id, tamanho) {
  const item = acharItem(id, tamanho);
  if (item) {
    item.qtd += 1;
  } else {
    carrinho.push({ id: id, tamanho: tamanho, qtd: 1 });
  }
  atualizarCarrinho();
}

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

function criarItemCarrinho(item) {
  const produto = buscarProduto(item.id);
  return `
    <div class="item-carrinho">
      <!-- ALTERADO: a miniatura agora usa a foto (com a cor como reserva) -->
      <div class="item-cor" style="background: ${fundoProduto(produto)};"></div>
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
  document.getElementById("btn-finalizar").disabled = carrinho.length === 0;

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

// ===== WHATSAPP =====
function montarMensagem() {
  let texto = "Olá! Gostaria de fazer este pedido:\n\n";

  carrinho.forEach(item => {
    const produto = buscarProduto(item.id);
    const subtotal = precoComDesconto(produto) * item.qtd;
    texto += `• ${item.qtd}x ${produto.nome} (Tam. ${item.tamanho}) - ${formatarPreco(subtotal)}\n`;
  });

  texto += `\nTotal: ${formatarPreco(calcularTotal())}`;
  return texto;
}

function finalizarPeloWhatsApp() {
  if (carrinho.length === 0) return;

  const mensagem = encodeURIComponent(montarMensagem());
  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${mensagem}`;

  window.open(url, "_blank");
}

// ===== INICIALIZAÇÃO DO CARRINHO =====
injetarCarrinho();

document.getElementById("carrinho-itens").addEventListener("click", function (evento) {
  const botao = evento.target.closest("button");
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const tamanho = botao.dataset.tam;
  const acao = botao.dataset.acao;

  if (acao === "mais") alterarQuantidade(id, tamanho, 1);
  if (acao === "menos") alterarQuantidade(id, tamanho, -1);
  if (acao === "remover") removerDoCarrinho(id, tamanho);
});

document.getElementById("btn-carrinho").addEventListener("click", function (evento) {
  evento.preventDefault();
  abrirCarrinho();
});

document.getElementById("fechar-carrinho").addEventListener("click", fecharCarrinho);
document.getElementById("overlay").addEventListener("click", fecharCarrinho);
document.getElementById("btn-finalizar").addEventListener("click", finalizarPeloWhatsApp);

carregarCarrinho();
atualizarCarrinho();
