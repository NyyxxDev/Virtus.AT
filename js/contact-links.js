/* ===================================================================
   VIRTUS — contact-links.js
   Preenche automaticamente todo elemento marcado com
   data-wa / data-ig / data-phone / data-hours / data-map
   usando os valores de VIRTUS_CONFIG (config.js).

   Assim, se o número ou o instagram mudar, basta editar
   config.js — nenhum outro arquivo precisa ser tocado.
=================================================================== */

function initContactLinks() {
  // links de WhatsApp (usam a mensagem padrão, a não ser que
  // o elemento já tenha um href customizado vindo de outro módulo)
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.href = VIRTUS_CONFIG.whatsappLink();
  });

  // links de Instagram
  document.querySelectorAll("[data-ig]").forEach((el) => {
    el.href = VIRTUS_CONFIG.instagramLink;
  });

  // texto do @instagram exibido
  document.querySelectorAll("[data-ig-text]").forEach((el) => {
    el.textContent = VIRTUS_CONFIG.instagramDisplay;
  });

  // texto do telefone exibido
  document.querySelectorAll("[data-phone-text]").forEach((el) => {
    el.textContent = VIRTUS_CONFIG.phoneDisplay;
  });

  // horário de atendimento
  document.querySelectorAll("[data-hours-text]").forEach((el) => {
    el.textContent = VIRTUS_CONFIG.horario;
  });

  // endereço
  document.querySelectorAll("[data-address-text]").forEach((el) => {
    el.textContent = VIRTUS_CONFIG.endereco;
  });

  // mapa embutido
  document.querySelectorAll("[data-map]").forEach((el) => {
    el.src = VIRTUS_CONFIG.mapsEmbed;
  });
}
