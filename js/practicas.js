import { dir } from "./rutas.js";
import { crearDatos } from "./sessionStorage.js";

const nombre = document.getElementById("nombre");
const diffNormal = document.getElementById("diffNormal");
const Intro = document.getElementById("Intro");
const diffDicil = document.getElementById("diffDificil");
const boton = document.getElementById("btn");

boton.addEventListener("click", () => {
    let datos = {};

    if (diffNormal.checked == true) {
        datos.dinero = 830000;
        datos.tiempo = 90;
        datos.diff = "Normal";
    } else {
        datos.dinero = 750000;
        datos.tiempo = 80;
        datos.diff = "Dificil";
    }

    datos.nombre = nombre.value;
    datos.etapas = 0;
    datos.dineroInicial = datos.dinero;
    datos.tiempoInicial = datos.tiempo;

    crearDatos(datos);
    dir("./paginas/Pantalla2.html");
});

boton.disabled = true;

nombre.addEventListener("input", () => {
    if (nombre.value.length > 0) {
        boton.disabled = false;
    } else {
        boton.disabled = true;
    }
});

diffDicil.addEventListener("change", () => {
    Intro.textContent = "";

    if (diffDicil.checked) {
        Intro.textContent = "Un presupuesto inicial de $750.000 y un plazo de 80 semanas. Cada decision que tomes tendra consecuencias en tu tiempo y dinero";
    }
});

diffNormal.addEventListener("change", () => {
    Intro.textContent = "";

    if (diffNormal.checked) {
        Intro.textContent = "Un presupuesto inicial de $830.000 y un plazo de 90 semanas. Cada decision que tomes tendra consecuencias en tu tiempo y dinero";
    }
});
