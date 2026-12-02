// Página visible de la extensión que pide el permiso de micrófono una sola vez.
// El documento offscreen no puede mostrar el aviso de Chrome; con el permiso ya dado
// al origen de la extensión, allí getUserMedia funciona sin preguntar.
const $ = (id) => document.getElementById(id);
const texto = (clave) => chrome.i18n.getMessage(clave);

function mostrar(clave, error) {
  const caja = $('resultado');
  caja.textContent = texto(clave);
  caja.classList.toggle('error', error);
  caja.hidden = false;
}

async function pedir() {
  $('pedir').disabled = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    for (const pista of stream.getTracks()) pista.stop(); // solo queríamos el permiso
    mostrar('permisoOk', false);
  } catch (e) {
    console.warn('Permiso de micrófono:', e);
    mostrar('permisoNo', true);
    $('pedir').disabled = false;
  }
}

document.title = texto('permisoTitulo');
for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = texto(el.dataset.i18n);
$('pedir').addEventListener('click', pedir);
