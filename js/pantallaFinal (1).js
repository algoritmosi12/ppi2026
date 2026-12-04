import { recuperarDatos } from "./sessionStorage.js";

const titulo = document.getElementById("titulo");
const mensaje = document.getElementById("mensaje");
const nombre = document.getElementById("nombre");
const dificultad = document.getElementById("dificultad");
const dinero = document.getElementById("dinero");
const tiempo = document.getElementById("tiempo");
const motivo = document.getElementById("motivo");

const datos = recuperarDatos();

let gano = false;

if (datos.etapas == 12 && datos.dinero >= 0 && datos.tiempo >= 0) {
    gano = true;
}

if (gano == true) {
    titulo.textContent = "¡Felicidades!";
    titulo.classList.add("text-success");
    mensaje.textContent = "Completaste las 12 etapas sin superar el presupuesto ni el plazo.";
} else {
    titulo.textContent = "¡Proyecto fallido!";
    titulo.classList.add("text-danger");
    mensaje.textContent = "No lograste completar el proyecto con los recursos disponibles.";

    if (datos.etapas < 12) {
        motivo.textContent = "No completaste las 12 etapas del proyecto.";
    } else if (datos.dinero < 0 && datos.tiempo < 0) {
        motivo.textContent = "Te excediste del presupuesto y del plazo.";
    } else if (datos.dinero < 0) {
        motivo.textContent = "Te quedaste sin presupuesto.";
    } else if (datos.tiempo < 0) {
        motivo.textContent = "Superaste el plazo establecido.";
    }
}

nombre.textContent = "Nombre: " + datos.nombre;
dificultad.textContent = "Dificultad: " + datos.diff;
dinero.textContent = "Presupuesto restante: $" + datos.dinero;
tiempo.textContent = "Tiempo restante: " + datos.tiempo + " semanas";
