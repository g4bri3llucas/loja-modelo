# Loja Modelo - Site de Vendas (demonstração)

Modelo de loja virtual criado para um cliente que hoje vende pelo Instagram e quer avaliar a ideia de ter um site próprio. O pedido é finalizado direto pelo **WhatsApp**, o mesmo canal de venda que o cliente já usa.

> Projeto de demonstração: nome, cores, produtos e imagens são fictícios.

**Demonstração online:** https://g4bri3llucas.github.io/loja-modelo/

![Página inicial no computador](img/preview-home.png)

![Página inicial no celular](img/preview-celular.png)

## Funcionalidades

- Faixa promocional e banner principal
- Vitrine de produtos em seções ("Mais vendidos", "Última chance")
- Preço original riscado + preço promocional calculado automaticamente
- Fotos dos produtos, com cor de reserva quando a foto não existe
- Página de produto com **escolha de tamanho** (validação: não deixa adicionar sem tamanho)
- Carrinho lateral: adicionar, aumentar/diminuir quantidade, remover e total
- Mesmo produto em tamanhos diferentes vira linhas separadas
- Carrinho salvo no navegador (continua ao recarregar a página)
- Botão **"Finalizar pelo WhatsApp"**: monta a mensagem do pedido com itens, tamanhos e total
- Layout responsivo, pensado primeiro para o celular

## Tecnologias

- HTML5
- CSS3 (Flexbox, Grid e media queries)
- JavaScript puro (sem frameworks e sem backend)
- `localStorage` para guardar o carrinho
- GitHub Pages para hospedagem

## Estrutura do projeto

```
loja-modelo/
├── index.html          # página inicial
├── produto.html        # página de produto (produto.html?id=NUMERO)
├── css/
│   ├── style.css       # estilos gerais, carrinho, rodapé e responsivo
│   └── produto.css     # estilos da página de produto
├── js/
│   ├── produtos.js     # dados dos produtos, funções de preço e imagem
│   ├── carrinho.js     # lógica do carrinho e envio pelo WhatsApp
│   ├── rodape.js       # links de contato do rodapé
│   ├── main.js         # cards da página inicial
│   └── produto.js      # página de produto e seleção de tamanho
└── img/
    └── produtos/       # fotos dos produtos (1.jpg, 2.jpg, ...)
```

## Como rodar localmente

Não precisa instalar nada. Baixe o projeto e abra o `index.html` no navegador:

```bash
git clone https://github.com/g4bri3llucas/loja-modelo.git
cd loja-modelo
```

## Como personalizar

- **Produtos, preços e tamanhos:** edite `js/produtos.js`.
- **Fotos:** coloque em `img/produtos/` com o número do produto (`1.jpg`, `2.jpg`...), proporção 3:4.
- **Desconto do site:** constante `DESCONTO` em `js/produtos.js`.
- **Número que recebe os pedidos:** constante `NUMERO_WHATSAPP` em `js/carrinho.js` (formato `55` + DDD + número, só dígitos).
- **Instagram:** constante `URL_INSTAGRAM` em `js/rodape.js`.
- **Cores:** variáveis no início do `css/style.css` (`:root`).

## O que aprendi / decisões do projeto

- Separar o JavaScript por responsabilidade (dados, carrinho, páginas) para reaproveitar o mesmo carrinho em várias páginas.
- Gerar a interface a partir de dados (lista de produtos) em vez de repetir HTML.
- Identificar item do carrinho por **produto + tamanho**.
- Delegação de eventos para elementos criados dinamicamente.
- Imagem com cor de reserva (fallback), para o site nunca ficar com "buraco".

## Próximos passos possíveis

- Controle de estoque por tamanho
- Menu hambúrguer no celular
- Prévia do link ao compartilhar no WhatsApp
- Cadastro de produtos por painel, caso o cliente aprove o site

---

Desenvolvido por [Gabriel Lucas](https://github.com/g4bri3llucas).
