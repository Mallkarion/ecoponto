"use strict";

const CHAVE_PONTOS = "ecoponto.pontos.v1";
const CHAVE_INICIALIZADO = "ecoponto.inicializado.v1";

export function lerPontosLocal() {
  try {
    const bruto = localStorage.getItem(CHAVE_PONTOS);
    if (!bruto) return [];
    const dados = JSON.parse(bruto);
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    console.error("Erro ao ler localStorage:", erro);
    return [];
  }
}

export function gravarPontosLocal(pontos) {
  try {
    localStorage.setItem(CHAVE_PONTOS, JSON.stringify(pontos));
    return true;
  } catch (erro) {
    console.error("Erro ao gravar no localStorage:", erro);
    return false;
  }
}

export function jaFoiInicializado() {
  try {
    return localStorage.getItem(CHAVE_INICIALIZADO) === "true";
  } catch {
    return false;
  }
}

export function marcarInicializado() {
  try {
    localStorage.setItem(CHAVE_INICIALIZADO, "true");
  } catch {
    /* ignora falha de storage */
  }
}

export async function carregarDadosIniciais() {
  const resposta = await fetch("./data/dados.json");
  if (!resposta.ok) {
    throw new Error(`Falha HTTP ${resposta.status} ao carregar dados.json`);
  }
  return resposta.json();
}
