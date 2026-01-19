const txtId = document.getElementById("txtId");
const txtNombre = document.getElementById("txtNombre");
const txtEscuela = document.getElementById("txtEscuela");
const btnAgregar = document.getElementById("btnAgregar");
const tabla = document.getElementById("tabla");
const tbody = document.getElementById("tbody");
const pError = document.getElementById("pError");


function agregarLista(){


    //tomar los valores de los inputs

    let tid = txtId.value;
    let tnombre =txtNombre.value;
    let tescuela = txtEscuela.value;

    // validar

    if(!tid || !tnombre ||!tescuela ){

        mostrarError("Faltaron campos por rellenar",5000);
        return;

 
}



//crear tr y td

    const fila=document.createElement("tr");
    const cid = document.createElement("td");
    const cnombre = document.createElement("td");
    const cescuela = document.createElement("td");


    cid.textContent=tid
    fila.appendChild(cid);

    cnombre.textContent=tnombre
    fila.appendChild(cnombre);
    
    cescuela.textContent=tescuela
    fila.appendChild(cescuela);

    tbody.appendChild(fila);
    tabla.appendChild(tbody);

   


    
    //limpiar
    txtId.value = "";
    txtNombre.value = "";
    txtEscuela.value = "";







}

function mostrarError(mensaje,tiempo){
pError.textContent=mensaje;


//funcion que recibe como argumento otra funcion, un valor Numerico
setTimeout(()=>{

    pError.textContent="";
    

},tiempo);

}


function peticion(){
let url = '../alumnos.json';

fetch(url,{method:'get'}


)

//promesa

.then(respose=> respose.json())
.then(data=>{
mostrarAlumnos(data);

}).catch(error=>{mostrarError(error,5000)})



}
//codificar el evento 


function mostrarAlumnos(data){

data.forEach(alumno => {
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

tabla.appendChild(tbody);

}

btnAgregar.addEventListener("click",agregarLista);
document.addEventListener('DOMContentLoaded',peticion);