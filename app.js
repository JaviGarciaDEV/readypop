'use strict';

// --- El móvil de la portada ---
const demo = document.getElementById('demo');
const found = demo.querySelector('.found');
const hint = document.getElementById('hint');
const again = document.getElementById('again');
const HINTS = { elegir: 'Partida aceptada. Ahora eliges campeón.', buscando: 'Rechazada. Vuelves a la espera.' };

function show(next) {
  found.hidden = Boolean(next);
  for (const name of Object.keys(HINTS)) document.getElementById(`demo-${name}`).hidden = name !== next;
  demo.classList.toggle('ringing', !next);
  hint.textContent = HINTS[next] || 'Pruébalo: pulsa Aceptar.';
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
// Enlaza la última versión pública. Mientras solo haya versiones de prueba, enlaza la más nueva y lo dice.
// Si GitHub no responde, los botones siguen llevando a la página de versiones.
const REPO = 'JaviGarciaDEV/readypop';

async function findDownload() {
  const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`);
  if (!res.ok) return;
  const releases = (await res.json()).filter((r) => !r.draft).sort((a, b) => b.published_at.localeCompare(a.published_at));
  const release = releases.find((r) => !r.prerelease) || releases[0];
  const installer = release?.assets.find((a) => a.name.endsWith('.exe'));
  if (!installer?.browser_download_url.startsWith(`https://github.com/${REPO}/`)) return;
  const label = `${release.prerelease ? 'Versión de prueba' : 'Versión'} ${release.tag_name.replace(/^v/, '')}`;
  const size = `${Math.round(installer.size / 1024 / 1024)} MB`;
  for (const link of document.querySelectorAll('.download')) link.href = installer.browser_download_url;
  for (const line of document.querySelectorAll('.release')) line.textContent = `${label}, ${size}. Gratis, para Windows 10 y 11`;
}
findDownload().catch(() => {});
