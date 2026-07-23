import Cliente from "./cliente.js";
import { guardarCliente, obtenerClientes } from "./storage.js";
import {
    formulario,
    obtenerDatos,
    mostrarMensaje,
    limpiarFormulario,
    mostrarHistorial
} from "./vista.js";

function manejarEnvio(e) {

    e.preventDefault();

    const datos = obtenerDatos();

    const cliente = new Cliente(
        datos.nombre,
        datos.apellido,
        datos.rol
    );

    if (!cliente.nombreValido()) {

        mostrarMensaje(
            "El nombre debe tener más de 3 caracteres.",
            "error"
        );

        return;
    }

    const guardado = guardarCliente(cliente);

    if (!guardado) {

        mostrarMensaje(
            "El cliente ya existe.",
            "error"
        );

        return;
    }

    mostrarMensaje(
        `¡Hola ${cliente.nombre}! Cliente registrado correctamente.`,
        "exito"
    );

    limpiarFormulario();
    mostrarHistorial(obtenerClientes());
}

function inicializar() {
    mostrarHistorial(obtenerClientes());
    formulario.addEventListener("submit", manejarEnvio);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializar);
} else {
    inicializar();
}