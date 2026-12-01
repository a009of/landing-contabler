"use strict";
//Mensaje en consola al dar click
const enlacesSeccion = document.querySelectorAll('a[href^="#"]'); //Busca todos los enlaces que apunten a secciones de la misma pagina.
enlacesSeccion.forEach((enlace) => {
    enlace.addEventListener("click", () => {
        const destino = enlace.getAttribute("href"); //Lee el valor del atributo (#funciones), devuelve null si el atributo no existiera
        if (destino) { //comprueba que no sea null o un texto vacio
            console.log("Navegando hacia:", destino);
        }
    });
});
//Fecha atuomatica
const spanYear = document.querySelector('#year');
const yearActual = new Date().getFullYear();
if (spanYear) {
    spanYear.textContent = String(yearActual);
}
;
//Mensaje en consola al dar click
const iniciarSesion = document.querySelector(".nav-button--outline");
iniciarSesion?.addEventListener("click", () => {
    console.log("Has hecho clck en Iniciar Sesión");
});
const registrarse = document.querySelector(".nav-button:not(.nav-button--outline)");
registrarse?.addEventListener("click", () => {
    console.log("Has hecho click en Registrarse");
});
//Modo oscuro y notificaciones
const modoOscuro = document.querySelector("#theme-toggle");
const notificacion = document.querySelector("#notificacion");
const inicio = document.querySelector('a[href="#inicio"]');
const funciones = document.querySelector('a[href="#funciones"]');
const contacto = document.querySelector('a[href="#contacto"]');
const vision = document.querySelector('a[href="#vision"]');
const temaGuardado = localStorage.getItem("tema");
let temporizador;
function mostrarNotificacion(mensaje) {
    if (notificacion) {
        clearTimeout(temporizador);
        notificacion.classList.remove("mostrar");
        void notificacion.offsetWidth;
        notificacion.textContent = mensaje;
        notificacion.classList.add("mostrar");
        temporizador = setTimeout(() => {
            notificacion.classList.remove("mostrar");
        }, 3000);
    }
}
if (modoOscuro) {
    const oscuroActivo = temaGuardado === "dark";
    document.body.classList.toggle("dark-mode", oscuroActivo);
    modoOscuro.textContent = oscuroActivo ? "☀" : "☽";
    modoOscuro.setAttribute("aria-label", oscuroActivo ? "Activar modo claro" : "Activar modo oscuro");
    modoOscuro.setAttribute("aria-pressed", String(oscuroActivo));
}
modoOscuro?.addEventListener("click", () => {
    console.log("El tema de contabler innovación ha sido cambiado");
    const temaActivo = document.body.classList.toggle("dark-mode");
    if (temaActivo) {
        localStorage.setItem("tema", "dark");
        mostrarNotificacion("Has activado el modo oscuro");
        modoOscuro.textContent = "☀";
        modoOscuro.setAttribute("aria-label", "Activar modo claro");
    }
    else {
        localStorage.setItem("tema", "light");
        mostrarNotificacion("Has activado el modo claro");
        modoOscuro.textContent = "☽";
        modoOscuro.setAttribute("aria-label", "Activar modo oscuro");
    }
});
inicio?.addEventListener("click", () => {
    mostrarNotificacion("Estás en la sección de inicio");
});
funciones?.addEventListener("click", () => {
    mostrarNotificacion("Estás en la sección de funciones");
});
contacto?.addEventListener("click", () => {
    mostrarNotificacion("Estás en la sección de contacto");
});
vision?.addEventListener("click", () => {
    mostrarNotificacion("Estás explorando la visión 360 de Contabler");
});
