/* Meus Fí: guarda o site no aparelho para abrir mesmo sem internet.
   Páginas e fotos: tenta a internet primeiro (para pegar a versão nova) e usa a cópia guardada se estiver sem sinal.
   Fontes do Google: usa a cópia guardada primeiro. */
const CACHE = "meus-fi-v7";
const BASE = [
  "./", "./index.html", "./manifest.json",
  "./icones/icone-192.png", "./icones/icone-512.png", "./icones/apple-touch-icon.png", "./icones/favicon-48.png",
  "./fotos/marelo.jpg", "./fotos/jurandir.jpg", "./fotos/betovi.jpg", "./fotos/sander.jpg", "./fotos/lobinho.jpg",
  "./fotos/sorriso.jpg", "./fotos/tonhao.jpg", "./fotos/canela.jpg", "./fotos/pururu.jpg",
  "./fotos/momento-turma.jpg", "./fotos/momento-betovi-marelo-tonhao.jpg", "./fotos/momento-marelo.jpg",
  "./fotos/momento-jurandir.jpg", "./fotos/momento-sander.jpg", "./fotos/momento-tonhao.jpg"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("meus-fi-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req, { cache: "no-cache" }).then(res => {
        if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
    );
  } else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return res;
      }))
    );
  }
});
