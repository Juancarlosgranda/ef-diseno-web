// Comportamiento propio del sitio. Bootstrap se encarga del menú, el carrusel y el acordeón.

// Carrusel: anuncia en texto qué imagen se está viendo
const carrusel = document.getElementById('carrusel');
if (carrusel) {
  const estado = document.getElementById('carrusel-estado');
  const total = carrusel.querySelectorAll('.carousel-item').length;
  carrusel.addEventListener('slid.bs.carousel', (evento) => {
    estado.textContent = `Imagen ${evento.to + 1} de ${total}`;
  });
}

// Formulario de solicitud: validación con mensajes claros
const form = document.getElementById('form-solicitud');
if (form) {
  const resumen = document.getElementById('form-errores');
  const lista = document.getElementById('form-errores-lista');
  const ok = document.getElementById('form-ok');
  const mensaje = document.getElementById('mensaje');
  const contador = document.getElementById('mensaje-contador');

  // Un mensaje por cada tipo de error, dicho en simple
  const mensajes = {
    nombre: (c) => c.validity.valueMissing ? 'Escribe tus nombres y apellidos.' : 'El nombre debe tener al menos 3 letras.',
    correo: (c) => c.validity.valueMissing ? 'Escribe tu correo electrónico.' : 'El correo no es válido. Debe tener el formato nombre@correo.com.',
    celular: () => 'El celular debe tener 9 dígitos y empezar con 9. Si prefieres, déjalo vacío.',
    modalidad: () => 'Elige una modalidad de la lista.',
    acepta: () => 'Marca la casilla para que podamos contactarte.',
  };

  const validarCampo = (campo) => {
    const error = document.getElementById(`${campo.id}-error`);
    if (!error) return true;
    const valido = campo.checkValidity();
    campo.classList.toggle('is-invalid', !valido);
    campo.classList.toggle('is-valid', valido && campo.value !== '' && campo.type !== 'checkbox');
    campo.setAttribute('aria-invalid', String(!valido));
    error.textContent = valido ? '' : mensajes[campo.id](campo);
    return valido;
  };

  const campos = [...form.elements].filter((c) => c.id && mensajes[c.id]);

  // Se valida al salir de cada campo, y se corrige en vivo si ya tenía error
  // Si el usuario ya está presionando "Enviar", no se valida al salir del campo:
  // el mensaje movería el botón y el clic se perdería
  let enviando = false;
  form.addEventListener('pointerdown', (e) => { enviando = Boolean(e.target.closest('[type="submit"]')); });

  campos.forEach((campo) => {
    campo.addEventListener('blur', () => { if (!enviando) validarCampo(campo); });
    campo.addEventListener('input', () => {
      if (campo.classList.contains('is-invalid')) validarCampo(campo);
    });
  });

  mensaje.addEventListener('input', () => {
    const quedan = mensaje.maxLength - mensaje.value.length;
    contador.textContent = quedan === 1 ? 'Queda 1 carácter.' : `Quedan ${quedan} caracteres.`;
  });

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    enviando = false;
    const conError = campos.filter((campo) => !validarCampo(campo));

    if (conError.length > 0) {
      // Resumen con enlaces a cada campo, y el foco pasa al resumen
      lista.replaceChildren(...conError.map((campo) => {
        const item = document.createElement('li');
        const enlace = document.createElement('a');
        enlace.href = `#${campo.id}`;
        enlace.textContent = document.getElementById(`${campo.id}-error`).textContent;
        enlace.addEventListener('click', (e) => { e.preventDefault(); campo.focus(); });
        item.append(enlace);
        return item;
      }));
      resumen.classList.remove('d-none');
      resumen.focus();
      return;
    }

    // Todo correcto: se confirma el envío (es una demo, no se envía a un servidor)
    resumen.classList.add('d-none');
    document.getElementById('form-ok-nombre').textContent = form.nombre.value.trim().split(' ')[0];
    form.classList.add('d-none');
    ok.classList.remove('d-none');
    ok.focus();
  });

  document.getElementById('form-nuevo').addEventListener('click', (evento) => {
    evento.preventDefault();
    form.reset();
    campos.forEach((c) => { c.classList.remove('is-valid', 'is-invalid'); c.removeAttribute('aria-invalid'); });
    contador.textContent = 'Quedan 300 caracteres.';
    ok.classList.add('d-none');
    form.classList.remove('d-none');
    form.nombre.focus();
  });
}
