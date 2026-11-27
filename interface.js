"use strict";

const $ = (id) => document.getElementById(id);
let temporizadorAviso = null;

export function avisar(texto) {
  const el = $("aviso");
  el.textContent = texto;
  el.hidden = false;
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

export function exibirBannerDados(mensagem, visivel = true) {
  const banner = $("status-dados");
  banner.textContent = mensagem;
  banner.hidden = !visivel;
}

export function atualizarStatusConexao() {
  const el = $("status-conexao");
  const online = navigator.onLine;
  el.textContent = online ? "Online" : "Offline";
  el.className = `status ${online ? "online" : "offline"}`;
}

export function preencherSelectCategorias(categorias) {
  const selectTipo = $("tipo");
  const selectFiltro = $("filtro");

  selectTipo.innerHTML = '<option value="">Selecione</option>';
  selectFiltro.innerHTML = '<option value="">Todos</option>';

  categorias.forEach((cat) => {
    const opt1 = document.createElement("option");
    opt1.value = cat;
    opt1.textContent = cat;
    selectTipo.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = cat;
    opt2.textContent = cat;
    selectFiltro.appendChild(opt2);
  });
}

export function limparErrosFormulario() {
  $("erro-nome").textContent = "";
  $("erro-tipo").textContent = "";
  $("erro-coords").textContent = "";
}

export function exibirErrosFormulario(erros) {
  limparErrosFormulario();
  if (erros.nome) $("erro-nome").textContent = erros.nome;
  if (erros.tipo) $("erro-tipo").textContent = erros.tipo;
  if (erros.coords) $("erro-coords").textContent = erros.coords;
}

export function prepararFormularioEdicao(ponto) {
  limparErrosFormulario();
  $("titulo-form").textContent = "Editar ponto";
  $("btn-salvar").textContent = "Atualizar ponto";
  $("btn-cancelar-edicao").hidden = false;

  $("ponto-id").value = ponto.id;
  $("nome").value = ponto.nome;
  $("tipo").value = ponto.tipo;
  $("obs").value = ponto.obs || "";
  $("lat").value = ponto.lat;
  $("lng").value = ponto.lng;
  $("coords-status").textContent = `Editando coordenadas: ${ponto.lat}, ${ponto.lng}`;
}

export function resetarFormularioCadastro() {
  limparErrosFormulario();
  $("form-ponto").reset();
  $("ponto-id").value = "";
  $("titulo-form").textContent = "Registrar ponto";
  $("btn-salvar").textContent = "Salvar ponto";
  $("btn-cancelar-edicao").hidden = true;
  $("coords-status").textContent = "Capture pelo GPS ou informe as coordenadas abaixo.";
}

export function atualizarContadorInicio(total) {
  $("total-pontos").textContent = String(total);
}

export function renderizarListaPontos(pontos, handlers) {
  const ul = $("pontos");
  ul.innerHTML = "";
  $("vazio").hidden = pontos.length > 0;

  pontos.forEach((p) => {
    const li = document.createElement("li");

    const h3 = document.createElement("h3");
    h3.textContent = p.nome;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = p.tipo;

    const coords = document.createElement("p");
    coords.className = "coords-texto";
    coords.textContent = `Coordenadas: ${p.lat}, ${p.lng}`;

    li.append(h3, tag);

    if (p.obs) {
      const obs = document.createElement("p");
      obs.className = "info";
      obs.textContent = p.obs;
      li.appendChild(obs);
    }

    li.appendChild(coords);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    acoes.append(
      criarBotao("Mapa", "", () => handlers.aoAbrirMapa(p)),
      criarBotao("Compart.", "", () => handlers.aoCompartilhar(p)),
      criarBotao("Editar", "", () => handlers.aoEditar(p.id)),
      criarBotao("Excluir", "btn-excluir", () => handlers.aoExcluir(p))
    );

    li.appendChild(acoes);
    ul.appendChild(li);
  });
}

function criarBotao(texto, classe, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = texto;
  if (classe) btn.className = classe;
  btn.addEventListener("click", onClick);
  return btn;
}
