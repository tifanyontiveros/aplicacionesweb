// Declarar los objetos
const txtId = document.getElementById("txtId");
const txtNombre = document.getElementById("txtNombre");
const txtEscuela = document.getElementById("txtEscuela");

const btnAgregar = document.getElementById("btnAgregar");
const tbody = document.getElementById("tbody");

function agregarLista() {
    // tomar los valores de los inputs
    let tid = txtId.value;
    let tnombre = txtNombre.value;
    let tescuela = txtEscuela.value;

    // validar
    if (!tid || !tnombre || !tescuela) {
        alert("Por favor complete todos los campos");
        return;
    }

    // crear tr y td
    let fila = document.createElement("tr");

    let cid = document.createElement("td");
    let cnombre = document.createElement("td");
    let cescuela = document.createElement("td");

    cid.textContent = tid;
    cnombre.textContent = tnombre;
    cescuela.textContent = tescuela;

    fila.appendChild(cid);
    fila.appendChild(cnombre);
    fila.appendChild(cescuela);

    tbody.appendChild(fila);

    // limpiar los campos
    txtId.value = "";
    txtNombre.value = "";
    txtEscuela.value = "";
}

// evento click
btnAgregar.addEventListener("click", agregarLista);