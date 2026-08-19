const form = document.querySelector("#contactForm");
const message = document.querySelector("#formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  message.hidden = false;
  message.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Para enviar los datos realmente, este formulario debe conectarse a un
// correo, WhatsApp o servicio de formularios. Mientras tanto, solo muestra
// una confirmación local y no transmite información del visitante.
