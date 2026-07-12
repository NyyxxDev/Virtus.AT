/* ===================================================================
   VIRTUS — services.js
   Renderiza os cards de "Serviços" a partir de VIRTUS_SERVICES
   (data.js). Cada card já sai com link de WhatsApp pré-preenchido.
=================================================================== */

function initServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  const cards = VIRTUS_SERVICES.map((s) => {
    const mensagem = `Olá! Vim pelo site da Virtus e gostaria de um orçamento para: ${s.title}.`;
    const link = VIRTUS_CONFIG.whatsappLink(mensagem);

    return `
      <div class="service-card">
        <div class="icon">${VIRTUS_ICONS.service}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <a class="req" href="${link}" target="_blank" rel="noopener">
          Solicitar orçamento
          ${VIRTUS_ICONS.arrow}
        </a>
      </div>`;
  });

  grid.innerHTML = cards.join("");
}
