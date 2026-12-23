'use strict';

// --- El móvil de la portada ---
const demo = document.getElementById('demo');
const found = demo.querySelector('.found');
const hint = document.getElementById('hint');
const again = document.getElementById('again');
const TEXT = {
  es: {
    hints: { elegir: 'Partida aceptada. Ahora eliges campeón.', buscando: 'Rechazada. Vuelves a la espera.' },
    tryIt: 'Pruébalo: pulsa Aceptar.',
    release: (version, size) => `Versión ${version}, ${size}. Gratis, para Windows 10 y 11`,
  },
  en: {
    hints: { elegir: 'Match accepted. Now you pick your champion.', buscando: 'Declined. You go back to waiting.' },
    tryIt: 'Try it: tap Accept.',
    release: (version, size) => `Version ${version}, ${size}. Free, for Windows 10 and 11. The app is in Spanish for now.`,
  },
}[document.documentElement.lang];

function show(next) {
  found.hidden = Boolean(next);
  for (const name of Object.keys(TEXT.hints)) document.getElementById(`demo-${name}`).hidden = name !== next;
  demo.classList.toggle('ringing', !next);
  hint.textContent = TEXT.hints[next] || TEXT.tryIt;
  again.hidden = !next;
}
for (const button of demo.querySelectorAll('[data-next]')) {
  button.onclick = () => {
    show(button.dataset.next);
    again.focus({ preventScroll: true });
  };
}
again.onclick = () => {
  show(null);
  demo.querySelector('.accept').focus({ preventScroll: true });
};

// --- Descarga ---
// Enlaza la última versión de producción. Las de prueba no se ofrecen.
// Si no hay ninguna o GitHub no responde, los botones siguen llevando a la página de versiones.
const REPO = 'JaviGarciaDEV/readypop';

async function findDownload() {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`);
  if (!res.ok) return;
  const release = await res.json();
  const installer = release.assets.find((a) => a.name.endsWith('.exe'));
  if (!installer?.browser_download_url.startsWith(`https://github.com/${REPO}/`)) return;
  const size = `${Math.round(installer.size / 1024 / 1024)} MB`;
  for (const link of document.querySelectorAll('.download')) link.href = installer.browser_download_url;
  for (const line of document.querySelectorAll('.release')) line.textContent = TEXT.release(release.tag_name.replace(/^v/, ''), size);
}
findDownload().catch(() => {});
