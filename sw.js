const cache='invoicecreator-06a3f79a53c8',paths=["/404.html","/about.html","/app/","/assets/html2canvas-LbMY6Wb0.js","/assets/index-CE30Yc62.css","/assets/index-R_h3dzwI.js","/assets/index.es-Coq5IMy1.js","/assets/pdf-C8gbRLEf.js","/assets/pdf.min-DqQgjFqh.js","/assets/pdf.worker.min-CIqJB0yW.mjs","/assets/pdf.worker.min-UqOn5EDC.js","/assets/purify.es-tjoRqKlB.js","/contact.html","/contractor-invoice-generator/","/credit-note-generator/","/dm-sans-latin-wght-normal.woff2","/favicon.svg","/freelance-invoice-generator/","/help/","/how-it-works.html","/how-to-create-an-invoice/","/how-to-write-a-quotation/","/icon-192.png","/icon-512.png","/","/invoice-generator-south-africa/","/invoice-templates/","/invoice-vs-quotation/","/manrope-latin-wght-normal.woff2","/musician-invoice-template/","/overdue-invoice-reminder/","/photography-invoice-template/","/pricing/","/privacy.html","/pro-forma-invoice/","/professional-invoice-generator/","/quotation-generator/","/receipt-generator/","/site.css","/site.js","/site.webmanifest","/sitemap.xml","/small-business-invoice-generator/","/south-african-invoice-requirements/","/terms.html","/vat-invoice-generator/"];
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches.open(cache).then((c) => c.addAll(paths.map((path) => new Request(path, { cache: 'reload' })))),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith('invoicecreator-') && k !== cache) await caches.delete(k)
      await self.clients.claim()
    })(),
  ),
)
// New workers wait for existing tabs to close. Keep code and documents on one compatible release.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (
    e.request.method !== 'GET' ||
    u.origin !== self.location.origin ||
    u.search ||
    !paths.includes(u.pathname)
  )
    return
  e.respondWith(caches.open(cache).then(async (c) => (await c.match(u.pathname)) || fetch(e.request)))
})
