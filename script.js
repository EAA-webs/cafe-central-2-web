
// MENÚ MÓVIL

const botonMenu = document.getElementById("boton-menu");
const navegacion = document.getElementById("navegacion");

botonMenu.addEventListener("click", function () {

    const abierto = navegacion.classList.toggle("abierta");

    botonMenu.setAttribute("aria-expanded", abierto);

    botonMenu.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
    );
});

// CERRAR EL MENÚ AL NAVEGAR

const enlaces = navegacion.querySelectorAll("a");

enlaces.forEach(function (enlace) {

    enlace.addEventListener("click", function () {

        navegacion.classList.remove("abierta");

        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");
    });
});

// AÑO AUTOMÁTICO

document.getElementById("anio").textContent =
    new Date().getFullYear();

// FORMULARIO DE DEMOSTRACIÓN

const formulario = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    respuesta.textContent =
        "¡Gracias, " + nombre +
        "! Esta demostración no envía el mensaje realmente.";

    formulario.reset();
});
