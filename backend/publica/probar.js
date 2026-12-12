const salida = document.getElementById('salida');

async function enviar(url, form) {
  const datos = Object.fromEntries(new FormData(form));
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  const json = await res.json();
  salida.textContent = `Status: ${res.status}\n\n` + JSON.stringify(json, null, 2);
}

document.getElementById('formRegistro').onsubmit = (e) => {
  e.preventDefault();
  enviar('/api/autenticacion/crear-cuenta', e.target);
};

document.getElementById('formLogin').onsubmit = (e) => {
  e.preventDefault();
  enviar('/api/autenticacion/inicio-sesion', e.target);
};