"use strict";

export function validarFormularioPonto({ nome, tipo, obs, lat, lng }) {
  const erros = {};

  const nomeLimpo = String(nome || "").trim();
  const tipoLimpo = String(tipo || "").trim();
  const obsLimpa = String(obs || "").trim();
  const latNum = Number(lat);
  const lngNum = Number(lng);

  if (!nomeLimpo) {
    erros.nome = "Informe o nome do local de descarte.";
  } else if (nomeLimpo.length < 3) {
    erros.nome = "O nome deve ter pelo menos 3 caracteres.";
  }

  if (!tipoLimpo) {
    erros.tipo = "Selecione o tipo de material aceito.";
  }

  if (
    lat === "" ||
    lng === "" ||
    Number.isNaN(latNum) ||
    Number.isNaN(lngNum) ||
    latNum < -90 ||
    latNum > 90 ||
    lngNum < -180 ||
    lngNum > 180
  ) {
    erros.coords = "Informe coordenadas válidas (Latitude entre -90 e 90; Longitude entre -180 e 180).";
  }

  const valido = Object.keys(erros).length === 0;

  return {
    valido,
    erros,
    dadosLimpos: {
      nome: nomeLimpo,
      tipo: tipoLimpo,
      obs: obsLimpa,
      lat: Number(latNum.toFixed(6)),
      lng: Number(lngNum.toFixed(6))
    }
  };
}
