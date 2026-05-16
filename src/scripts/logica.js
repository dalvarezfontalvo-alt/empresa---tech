// Lista de empleados
let total = 0;

// Función agregar empleado
function agregarEmpleado() {

    // Obtener input
    const input =
    document.getElementById("nombreEmpleado");

    // Obtener texto
    const nombre = input.value;

    // Validar
    if(nombre === "") {

        alert("Escribe un nombre");
        return;
    }

    // Obtener lista
    const lista =
    document.getElementById("listaEmpleados");

    // Crear elemento li
    const li =
    document.createElement("li");

    // Crear span
    const span =
    document.createElement("span");

    span.textContent =
    nombre + " - Activo";

    span.classList.add("activo");

    // Evento click
    span.addEventListener("click", () => {

        if(span.textContent.includes("Activo")) {

            span.textContent =
            nombre + " - Inactivo";

            span.style.color = "red";

        } else {

            span.textContent =
            nombre + " - Activo";

            span.style.color = "green";
        }
    });

    // Botón eliminar
    const botonEliminar =
    document.createElement("button");

    botonEliminar.textContent =
    "Eliminar";

    // Evento eliminar
    botonEliminar.addEventListener("click", () => {

        li.remove();

        total--;

        actualizarContador();
    });

    // Agregar elementos
    li.appendChild(span);

    li.appendChild(botonEliminar);

    lista.appendChild(li);

    // Limpiar input
    input.value = "";

    // Actualizar contador
    total++;

    actualizarContador();
}

// Función contador
function actualizarContador() {

    const contador =
    document.getElementById("contador");

    contador.textContent =
    "Empleados registrados: " + total;
}