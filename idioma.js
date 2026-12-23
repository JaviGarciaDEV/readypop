'use strict';

// Abre la web en el idioma del visitante: el que haya elegido o, si no, el de su navegador.
// Va en la cabecera, detrás de los <link hreflang>, para decidir antes de que se vea nada.
(() => {
  const saved = () => {
    try {
      return localStorage.getItem('idioma');
    } catch {
      return null;
    }
  };
  const save = (event) => {
    const link = event.target.closest?.('.lang a');
    if (!link) return;
    try {
      localStorage.setItem('idioma', link.hreflang);
    } catch {}
  };
  document.addEventListener('click', save);
  document.addEventListener('auxclick', save); // con el botón central se abre en otra pestaña

  // A quien ya navega por la web no se le cambia la página, y los buscadores tienen que ver las dos.
  if (document.referrer.startsWith(`${location.origin}/`)) return;
  if (/bot|crawl|spider|slurp/i.test(navigator.userAgent)) return;

  // Quien usa el navegador en catalán, gallego o euskera entiende mejor el español que el inglés.
  const known = { es: 'es', ca: 'es', gl: 'es', eu: 'es', en: 'en' };
  const own = navigator.languages.map((name) => known[name.toLowerCase().split('-')[0]]).find(Boolean);
  const choice = saved();
  const wanted = choice === 'es' || choice === 'en' ? choice : own || 'en';
  if (wanted === document.documentElement.lang) return;
  const other = document.querySelector(`link[hreflang="${wanted}"]`);
  location.replace(new URL(other.href).pathname + location.search + location.hash);
})();
