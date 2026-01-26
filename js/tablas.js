const txtId = document.getElementById("txtId");
const txtNombre = document.getElementById("txtNombre");
const txtEscuela = document.getElementById("txtEscuela");
const btnAgregar = document.getElementById("btnAgregar");
const tabla = document.getElementById("tabla");
const tbody = document.getElementById("tbody");
const pError = document.getElementById("pError");


function peticion() {
    const url = '../alumnos.json'; 

    fetch(url)
        .then(response => {
            
            if (!response.ok) {
                throw new Error("No se pudo cargar el archivo JSON. Verifica que 'alumnos.json' esté en la carpeta.");
            }
            return response.json();
        })
        .then(data => {
            mostrarAlumnos(data);
        })
        .catch(error => {
            console.error(error);
            mostrarError("Error: " + error.message, 5000);
        });
}


function mostrarAlumnos(lista) {

    lista.forEach(alumno => {
        const fila = document.createElement('tr');

        const cid = document.createElement('td');
        cid.textContent = alumno.id;
        fila.appendChild(cid);

        const cnombre = document.createElement('td');
        cnombre.textContent = alumno.nombre;
        fila.appendChild(cnombre);

        const cescuela = document.createElement('td');
        cescuela.textContent = alumno.escuela;
        fila.appendChild(cescuela);

        tbody.appendChild(fila);
    });
}


function agregarLista() {
    let tid = txtId.value;
    let tnombre = txtNombre.value;
    let tescuela = txtEscuela.value;

    if (!tid || !tnombre || !tescuela) {
        mostrarError("Faltaron campos por rellenar", 3000);
        return;
    }

    const fila = document.createElement("tr");
    
    const cid = document.createElement("td");
    cid.textContent = tid;
    fila.appendChild(cid);

    const cnombre = document.createElement("td");
    cnombre.textContent = tnombre;
    fila.appendChild(cnombre);

    const cescuela = document.createElement("td");
    cescuela.textContent = tescuela;
    fila.appendChild(cescuela);

    
    tbody.appendChild(fila);

    
    txtId.value = "";
    txtNombre.value = "";
    txtEscuela.value = "";
}


function mostrarError(mensaje, tiempo) {
    pError.textContent = mensaje;
    setTimeout(() => {
        pError.textContent = "";
    }, tiempo);
}


btnAgregar.addEventListener("click", agregarLista);
document.addEventListener('DOMContentLoaded', peticion);