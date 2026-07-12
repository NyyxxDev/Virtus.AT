/* ===================================================================
   VIRTUS — config.js
   Dados centrais do negócio. Se algo mudar (telefone, instagram,
   horário, endereço), corrija SOMENTE aqui — o resto do site
   se atualiza sozinho.
=================================================================== */

const VIRTUS_CONFIG = {
  // Telefone/WhatsApp — formato internacional, só números (55 + DDD + número)
  whatsappNumber: "5511986659069",

  // Instagram (sem o @, usado para montar o link e o texto exibido)
  instagramHandle: "Virtus.at",

  // Horário de atendimento
  horario: "Segunda a sábado, 09h às 19h",

  // Endereço — trocar pelo endereço completo da loja
  endereco: "Atendimento no local — substitua pelo endereço completo",

  // Query usada no Google Maps (bairro/cidade ou endereço completo)
  mapsQuery: "Arujá, SP",

  // Mensagem padrão enviada ao clicar em "Falar no WhatsApp"
  mensagemPadrao: "Olá! Vim pelo site da Virtus e gostaria de um orçamento.",
};

// -------- não precisa editar daqui para baixo --------
VIRTUS_CONFIG.whatsappLink = (mensagem) =>
  `https://wa.me/${VIRTUS_CONFIG.whatsappNumber}?text=${encodeURIComponent(mensagem || VIRTUS_CONFIG.mensagemPadrao)}`;

VIRTUS_CONFIG.instagramLink = `https://instagram.com/${VIRTUS_CONFIG.instagramHandle}`;
VIRTUS_CONFIG.instagramDisplay = `@${VIRTUS_CONFIG.instagramHandle}`;
VIRTUS_CONFIG.phoneDisplay = "(11) 9 8665-9069";
VIRTUS_CONFIG.mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(VIRTUS_CONFIG.mapsQuery)}&output=embed`;
