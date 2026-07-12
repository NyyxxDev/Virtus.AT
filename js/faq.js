/* ===================================================================
   VIRTUS — faq.js
   Renderiza as perguntas de VIRTUS_FAQ (data.js) e controla o
   acordeão (abrir/fechar uma pergunta por vez).
=================================================================== */

function initFaq() {
  const list = document.getElementById("faq-list");
  if (!list) return;

  const items = VIRTUS_FAQ.map(
    (f) => `
      <div class="faq-item">
        <button class="faq-q" aria-expanded="false">
          <span>${f.q}</span>
          ${VIRTUS_ICONS.plus}
        </button>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>`
  );

  list.innerHTML = items.join("");

  list.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const answer = item.querySelector(".faq-a");
      const isOpen = item.classList.contains("open");

      // fecha todas as outras perguntas
      list.querySelectorAll(".faq-item").forEach((fi) => {
        fi.classList.remove("open");
        fi.querySelector(".faq-a").style.maxHeight = null;
        fi.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}
