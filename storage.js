const CLAVE = "clientes";

const CLIENTES_INICIALES = [
    { nombre: "Ana", apellido: "Pérez", rol: "Cliente" },
    { nombre: "Luis", apellido: "Torres", rol: "Empleado" }
];

export function obtenerClientes() {

    let clientes = localStorage.getItem(CLAVE);

    if (clientes === null) {
        localStorage.setItem(CLAVE, JSON.stringify(CLIENTES_INICIALES));
        return CLIENTES_INICIALES;
    }

    const clientesParseados = JSON.parse(clientes);

    if (clientesParseados.length === 0) {
        localStorage.setItem(CLAVE, JSON.stringify(CLIENTES_INICIALES));
        return CLIENTES_INICIALES;
    }

    return clientesParseados;
}

export function guardarCliente(cliente) {

    const clientes = obtenerClientes();

    const existe = clientes.some(c =>
        c.nombre.toLowerCase() === cliente.nombre.toLowerCase() &&
        c.apellido.toLowerCase() === cliente.apellido.toLowerCase()
    );

    if (existe) {
        return false;
    }

    clientes.push(cliente);

    localStorage.setItem(CLAVE, JSON.stringify(clientes));

    return true;
}