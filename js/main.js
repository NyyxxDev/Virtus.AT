/* ===================================================================
   VIRTUS — main.js
   Ponto único de entrada. Roda quando o HTML termina de carregar
   e chama cada módulo na ordem certa. Se um módulo der erro,
   é AQUI que você vai ver em qual arquivo procurar.
=================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  try {
    initContactLinks(); // config.js -> preenche telefone/instagram/mapa
    initServices();     // data.js + icons.js -> monta os cards de serviço
    initFaq();           // data.js + icons.js -> monta o acordeão
    initNav();            // menu mobile
  } catch (err) {
    console.error("Erro ao iniciar o site Virtus:", err);
  }
});
