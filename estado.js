"use strict";

import { lerPontosLocal, gravarPontosLocal } from "./armazenamento.js";

const estado = {
  pontos: [],
  categorias: [
    "Eletrônicos",
    "Pilhas e baterias",
    "Papel e papelão",
    "Plástico e metal",
    "Vidro"
  ],
  filtroAtual: "",
  idEmEdicao: null
};

export function inicializarEstado(pontosIniciais = [], categoriasJson = []) {
  const salvos = lerPontosLocal();
  estado.pontos = salvos.length > 0 ? salvos : pontosIniciais;
  if (salvos.length === 0 && pontosIniciais.length > 0) {
    gravarPontosLocal(estado.pontos);
  }
  if (Array.isArray(categoriasJson) && categoriasJson.length > 0) {
    estado.categorias = categoriasJson;
  }
}

export function obterCategorias() {
  return [...estado.categorias];
}

export function obterPontosFiltrados() {
  if (!estado.filtroAtual) return [...estado.pontos];
  return estado.pontos.filter((p) => p.tipo === estado.filtroAtual);
}

export function obterTodosPontos() {
  return [...estado.pontos];
}

export function obterPontoPorId(id) {
  return estado.pontos.find((p) => p.id === Number(id)) || null;
}

export function definirFiltro(tipo) {
  estado.filtroAtual = tipo;
}

export function definirEdicao(id) {
  estado.idEmEdicao = id ? Number(id) : null;
}

export function obterIdEmEdicao() {
  return estado.idEmEdicao;
}

export function salvarOuAtualizarPonto(dados) {
  if (estado.idEmEdicao) {
    estado.pontos = estado.pontos.map((p) =>
      p.id === estado.idEmEdicao ? { ...p, ...dados, id: estado.idEmEdicao } : p
    );
    estado.idEmEdicao = null;
  } else {
    estado.pontos.unshift({
      id: Date.now(),
      ...dados
    });
  }
  return gravarPontosLocal(estado.pontos);
}

export function removerPonto(id) {
  estado.pontos = estado.pontos.filter((p) => p.id !== Number(id));
  return gravarPontosLocal(estado.pontos);
}

export function substituirTodosPontos(novosPontos) {
  estado.pontos = [...novosPontos];
  return gravarPontosLocal(estado.pontos);
}
