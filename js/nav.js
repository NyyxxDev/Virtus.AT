/* ===================================================================
   VIRTUS — nav.js
   Menu mobile (burger) e fechamento automático ao clicar num link.
=================================================================== */

function initNav() {
  const burger = document.getElementById("burger");
  const links = document.querySelector("nav.links");
  const cta = document.querySelector(".nav-cta");
  if (!burger || !links) return;

  function toggleMenu(forceClose) {
    const willOpen = forceClose ? false : !links.classList.contains("open");
    links.classList.toggle("open", willOpen);
    cta.classList.toggle("open", willOpen);
    burger.classList.toggle("open", willOpen);
    burger.setAttribute("aria-expanded", String(willOpen));
    document.body.style.overflow = willOpen ? "hidden" : "";
  }

  burger.addEventListener("click", () => toggleMenu());

  // fecha o menu ao clicar em qualquer link do menu (mobile)
  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => toggleMenu(true));
  });

  // fecha o menu se a tela for redimensionada para desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) toggleMenu(true);
  });
}
