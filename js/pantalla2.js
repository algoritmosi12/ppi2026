import { recuperarDatos } from "./sessionStorage.js";
import { reloj } from "./reloj.js";
import { dir } from "./rutas.js";

const tiempototal = document.getElementById("tiempototal");
const diff = document.getElementById("diff");
const dinero = document.getElementById("dinero");
const nombre = document.getElementById("nombre");
const tiempo = document.getElementById("tiempo");
const btn = document.getElementById("btn");

const opcionA = document.getElementById("opcionA");
const opcionB = document.getElementById("opcionB");
const opcionC = document.getElementById("opcionC");

const datos = recuperarDatos();

diff.textContent = "Dificultad: " + datos.diff;
dinero.textContent = "DINERO: $ " + datos.dinero;
tiempototal.textContent = "TIEMPO: " + datos.tiempo;
nombre.textContent = "Nombre: " + datos.nombre;

reloj(tiempo);

function leerNumero(id) {
    let dato = document.getElementById(id);

    if (dato == null) {
        return 0;
    }

    let valorTexto = dato.getAttribute("value");

    if (valorTexto == null || valorTexto == "") {
        return 0;
    }

    return Number(valorTexto);
}

function guardarYAvanzar() {
    datos.etapas = datos.etapas + 1;
    sessionStorage.setItem("usuario", JSON.stringify(datos));
    dir(btn.value);
}

btn.addEventListener("click", () => {
    let cambioTiempo = 0;
    let cambioDinero = 0;

    if (opcionA.checked) {
        cambioTiempo = leerNumero("semanaA");
        cambioDinero = leerNumero("presupuestoA");
        datos.tiempo = datos.tiempo + cambioTiempo;
        datos.dinero = datos.dinero + cambioDinero;
        guardarYAvanzar();
    } else if (opcionB.checked) {
        cambioTiempo = leerNumero("semanaB");
        cambioDinero = leerNumero("presupuestoB");
        datos.tiempo = datos.tiempo + cambioTiempo;
        datos.dinero = datos.dinero + cambioDinero;
        guardarYAvanzar();
    } else if (opcionC.checked) {
        cambioTiempo = leerNumero("semanaC");
        cambioDinero = leerNumero("presupuestoC");

        let numeroRandom = Math.floor(Math.random() * 2) + 1;
        let resultado = "";
        let mensaje = "";
        let icono = "";

        if (numeroRandom == 1) {
            resultado = "¡La tirada salió bien!";
            mensaje = "La decisión tuvo éxito. Se aplican los cambios normales de la opción C.";
            icono = "success";
        } else {
            resultado = "La tirada salió mal";
            icono = "error";

            let tarjetaC = opcionC.parentElement.parentElement.parentElement;
            let semanasFallo = Number(tarjetaC.getAttribute("data-fallo-semanas"));
            let presupuestoFallo = Number(tarjetaC.getAttribute("data-fallo-presupuesto"));

            cambioTiempo = cambioTiempo + semanasFallo;
            cambioDinero = cambioDinero + presupuestoFallo;

            mensaje = "La decisión falló y generó consecuencias adicionales.";
        }

        datos.tiempo = datos.tiempo + cambioTiempo;
        datos.dinero = datos.dinero + cambioDinero;
        datos.etapas = datos.etapas + 1;
        sessionStorage.setItem("usuario", JSON.stringify(datos));

        btn.disabled = true;

        Swal.fire({
            title: resultado,
            text: mensaje + " Tiempo: " + cambioTiempo + " semanas. Dinero: $" + cambioDinero,
            icon: icono,
            confirmButtonText: "Continuar"
        }).then(function () {
            dir(btn.value);
        });
    } else {
        Swal.fire({
            title: "Elegí una opción",
            text: "Tenés que seleccionar A, B o C para continuar.",
            icon: "warning",
            confirmButtonText: "Entendido"
        });
    }
});
