const salida = document.getElementById('salida');

async function peticion(url, metodo, datos = null) {
  salida.textContent = `Enviando ${metodo} a ${url}...`;

  const opciones = {
    method: metodo,
    credentials: 'include', // Envía y recibe cookies httpOnly automáticamente
    headers: {}
  };

  if (datos) {
    opciones.headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(datos);
  }

  try {
    const res = await fetch(url, opciones);
    const json = await res.json();
    salida.textContent = `Petición: ${metodo} ${url}\nStatus: ${res.status}\n\n${JSON.stringify(json, null, 2)}`;
  } catch (err) {
    salida.textContent = `Error de red o respuesta no JSON:\n${err.message}`;
  }
}

// 1. Crear cuenta (POST)
document.getElementById('formRegistro').onsubmit = (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(e.target));
  peticion('/api/autenticacion/crear-cuenta', 'POST', datos);
};

// 2. Iniciar sesión (POST)
document.getElementById('formLogin').onsubmit = (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(e.target));
  peticion('/api/autenticacion/inicio-sesion', 'POST', datos);
};

// 3. Consultar perfil (GET)
document.getElementById('btnVerPerfil').onclick = () => {
  peticion('/api/perfil', 'GET');
};

// 4. Modificar perfil (PUT)
document.getElementById('formModificarPerfil').onsubmit = (e) => {
  e.preventDefault();
  const datos = Object.fromEntries(new FormData(e.target));
  peticion('/api/perfil', 'PUT', datos);
};

// 5. Eliminar perfil (DELETE)
document.getElementById('btnEliminarPerfil').onclick = () => {
  if (confirm('¿Seguro que quieres borrar el usuario de la BBDD?')) {
    peticion('/api/perfil', 'DELETE');
  }
};