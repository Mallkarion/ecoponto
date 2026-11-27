"use strict";

const VERSAO_CACHE = "ecoponto-v1.0.0";
const ARQUIVOS_ESSENCIAIS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./data/dados.json",
  "./js/app.js",
  "./js/armazenamento.js",
  "./js/estado.js",
  "./js/interface.js",
  "./js/navegacao.js",
  "./js/validacao.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSAO_CACHE).then((cache) => cache.addAll(ARQUIVOS_ESSENCIAIS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((chaves) =>
      Promise.all(
        chaves
          .filter((chave) => chave !== VERSAO_CACHE)
          .map((chave) => caches.delete(chave))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((respostaCache) => {
      if (respostaCache) {
        return respostaCache;
      }
      return fetch(event.request)
        .then((respostaRede) => {
          if (
            respostaRede &&
            respostaRede.status === 200 &&
            respostaRede.type === "basic"
          ) {
            const copia = respostaRede.clone();
            caches.open(VERSAO_CACHE).then((cache) => {
              cache.put(event.request, copia);
            });
          }
          return respostaRede;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
        });
    })
  );
});
