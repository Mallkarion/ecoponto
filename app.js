"use strict";

import {
  carregarDadosIniciais,
  jaFoiInicializado,
  marcarInicializado
} from "./armazenamento.js";
import {
  inicializarEstado,
  obterCategorias,
  obterPontosFiltrados,
  obterTodosPontos,
  obterPontoPorId,
  definirFiltro,
  definirEdicao,
  salvarOuAtualizarPonto,
  removerPonto,
  substituirTodosPontos
} from "./estado.js";
import { validarFormularioPonto } from "./validacao.js";
import { iniciarNavegacao, navegarPara } from "./navegacao.js";
import {
  avisar,
  exibirBannerDados,
  atualizarStatusConexao,
  preencherSelectCategorias,
  exibirErrosFormulario,
  prepararFormularioEdicao,
  resetarFormularioCadastro,
  atualizarContadorInicio,
  renderizarListaPontos
} from "./interface.js";

const $ = (id) => document.getElementById(id);

function gerarLinkMapa(ponto) {
  return `https://www.openstreetmap.org/?mlat=${ponto.lat}&mlon=${ponto.lng}#map=17/${ponto.lat}/${ponto.lng}`;
}

async function compartilharPonto(ponto) {
  const texto = `EcoPonto: ${ponto.nome} (${ponto.tipo}) - ${gerarLinkMapa(ponto)}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "EcoPonto", text: texto });
      return;
    } catch {
      /* usuário cancelou compartilhamento nativo */
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(texto);
      avisar("Link copiado para a área de transferência.");
      return;
    } catch {
      /* fallback falhou */
    }
  }
  avisar("Não foi possível compartilhar neste navegador.");
}

function atualizarTelas() {
  atualizarContadorInicio(obterTodosPontos().length);
  renderizarListaPontos(obterPontosFiltrados(), {
    aoAbrirMapa: (ponto) => {
      window.open(gerarLinkMapa(ponto), "_blank", "noopener");
    },
    aoCompartilhar: (ponto) => {
      compartilharPonto(ponto);
    },
    aoEditar: (id) => {
      const ponto = obterPontoPorId(id);
      if (!ponto) return;
      definirEdicao(id);
      prepararFormularioEdicao(ponto);
      navegarPara("registrar");
    },
    aoExcluir: (ponto) => {
      const confirmado = window.confirm(
        `Deseja realmente excluir o ponto "${ponto.nome}"? Esta ação não pode ser desfeita.`
      );
      if (!confirmado) return;
      removerPonto(ponto.id);
      atualizarTelas();
      avisar("Ponto excluído com sucesso.");
    }
  });
}

function configurarEventos() {
  window.addEventListener("online", () => {
    atualizarStatusConexao();
    avisar("Conexão reestabelecida.");
  });

  window.addEventListener("offline", () => {
    atualizarStatusConexao();
    avisar("Você está offline. Os dados locais continuam disponíveis.");
  });

  $("btn-localizar").addEventListener("click", () => {
    if (!("geolocation" in navigator)) {
      $("coords-status").textContent =
        "Geolocalização não suportada. Preencha latitude e longitude manualmente.";
      return;
    }

    $("coords-status").textContent = "Obtendo localização via GPS...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        $("lat").value = lat;
        $("lng").value = lng;
        $("coords-status").textContent = `Localização capturada: ${lat}, ${lng}`;
        avisar("Coordenadas capturadas!");
      },
      () => {
        $("coords-status").textContent =
          "Permissão negada ou GPS indisponível. Digite a latitude e longitude manualmente.";
        avisar("Não foi possível obter o GPS. Use os campos manuais.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

  $("form-ponto").addEventListener("submit", (e) => {
    e.preventDefault();

    const resultado = validarFormularioPonto({
      nome: $("nome").value,
      tipo: $("tipo").value,
      obs: $("obs").value,
      lat: $("lat").value,
      lng: $("lng").value
    });

    if (!resultado.valido) {
      exibirErrosFormulario(resultado.erros);
      avisar("Corrija os campos destacados antes de salvar.");
      return;
    }

    const ok = salvarOuAtualizarPonto(resultado.dadosLimpos);
    if (!ok) {
      avisar("Erro ao salvar no armazenamento local do dispositivo.");
      return;
    }

    resetarFormularioCadastro();
    definirEdicao(null);
    atualizarTelas();
    avisar("Ponto salvo com sucesso!");
    navegarPara("lista");
  });

  $("btn-cancelar-edicao").addEventListener("click", () => {
    definirEdicao(null);
    resetarFormularioCadastro();
    navegarPara("lista");
  });

  $("filtro").addEventListener("change", (e) => {
    definirFiltro(e.target.value);
    atualizarTelas();
  });

  $("btn-restaurar-exemplos").addEventListener("click", async () => {
    const confirmado = window.confirm(
      "Deseja restaurar os pontos de exemplo iniciais? Seus registros atuais serão substituídos."
    );
    if (!confirmado) return;
    try {
      const dados = await carregarDadosIniciais();
      substituirTodosPontos(dados.pontosIniciais || []);
      atualizarTelas();
      avisar("Pontos de exemplo restaurados.");
    } catch {
      avisar("Não foi possível carregar o arquivo dados.json.");
    }
  });
}

function registrarServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch((erro) => console.error("Falha ao registrar Service Worker:", erro));
  }
}

async function iniciarAplicacao() {
  atualizarStatusConexao();
  registrarServiceWorker();
  configurarEventos();

  exibirBannerDados("Carregando categorias e dados iniciais...", true);
  try {
    const dadosJson = await carregarDadosIniciais();
    const iniciais = jaFoiInicializado() ? [] : (dadosJson.pontosIniciais || []);
    inicializarEstado(iniciais, dadosJson.categorias || []);
    marcarInicializado();
    exibirBannerDados("", false);
  } catch (erro) {
    console.warn("Usando configuração padrão offline:", erro);
    inicializarEstado([], []);
    exibirBannerDados(
      "Aviso: Não foi possível carregar dados.json. Operando com dados locais.",
      true
    );
  }

  preencherSelectCategorias(obterCategorias());
  atualizarTelas();

  iniciarNavegacao((rota) => {
    if (rota === "lista" || rota === "inicio") {
      atualizarTelas();
    }
  });
}

iniciarAplicacao();
