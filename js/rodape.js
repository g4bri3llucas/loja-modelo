// ===== RODAPÉ: LINKS DE CONTATO =====
// Este arquivo é carregado DEPOIS do carrinho.js, por isso consegue usar
// a constante NUMERO_WHATSAPP definida lá (scripts comuns compartilham as mesmas variáveis globais).

// Perfil do Instagram do cliente. Troque pelo link real quando ele autorizar.
const URL_INSTAGRAM = "https://www.instagram.com/";

const linkWhatsapp = document.getElementById("link-whatsapp");
const linkInstagram = document.getElementById("link-instagram");

// O "if" evita erro caso a página não tenha o link.
if (linkWhatsapp) {
  linkWhatsapp.href = `https://wa.me/${NUMERO_WHATSAPP}`;
}

if (linkInstagram) {
  linkInstagram.href = URL_INSTAGRAM;
}
