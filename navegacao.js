"use strict";

const TELAS_VALIDAS = ["inicio", "registrar", "lista", "sobre"];

export function navegarPara(rota, aoMudarTela) {
  const destino = TELAS_VALIDAS.includes(rota) ? rota : "inicio";

  document.querySelectorAll(".tela").forEach((secao) => {
    secao.classList.toggle("ativa", secao.id === destino);
  });

  document.querySelectorAll(".menu button").forEach((botao) => {
    const ativo = botao.dataset.ir === destino;
    botao.classList.toggle("ativo", ativo);
    botao.setAttribute("aria-current", ativo ? "page" : "false");
  });

  if (window.location.hash !== `#${destino}`) {
    history.replaceState(null, "", `#${destino}`);
  }

  if (typeof aoMudarTela === "function") {
    aoMudarTela(destino);
  }
}

export function iniciarNavegacao(aoMudarTela) {
  document.querySelectorAll("[data-ir]").forEach((elemento) => {
    elemento.addEventListener("click", () => {
      navegarPara(elemento.dataset.ir, aoMudarTela);
    });
  });

  window.addEventListener("hashchange", () => {
    const rotaHash = window.location.hash.replace("#", "");
    navegarPara(rotaHash, aoMudarTela);
  });

  const rotaInicial = window.location.hash.replace("#", "") || "inicio";
  navegarPara(rotaInicial, aoMudarTela);
}
