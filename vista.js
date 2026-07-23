import { obtenerClientes } from "./storage.js";

const formulario = document.getElementById("formCliente");
const mensaje = document.getElementById("mensaje");

export function obtenerDatos() {

    return {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        rol: document.getElementById("rol").value
    };

}

export function mostrarMensaje(texto, tipo) {

    mensaje.textContent = texto;

    mensaje.className = "mensaje";

    if (tipo === "error") {
        mensaje.classList.add("error");
    } else {
        mensaje.classList.add("exito");
    }

}

export function limpiarFormulario() {
    formulario.reset();
}

export function mostrarHistorial(clientes) {
    const lista = document.getElementById("listaClientes");

    if (!lista) return;

    if (!Array.isArray(clientes) || clientes.length === 0) {
        lista.innerHTML = '<tr><td colspan="3" class="vacio">Aún no hay clientes registrados.</td></tr>';
        return;
    }

    lista.innerHTML = clientes
        .map(cliente => `
            <tr>
                <td>${cliente.nombre}</td>
                <td>${cliente.apellido}</td>
                <td>${cliente.rol}</td>
            </tr>
        `)
        .join("");
}

export { formulario };