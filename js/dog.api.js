console.log("Iniciando Dog API");

const select = document.getElementById("selectPerro");
const btnVer = document.getElementById("btnVer");
const btnLimpiar = document.getElementById("btnLimpiar");
const img = document.getElementById("imgPerro");

const imgOriginal = img.src;

const urlInicio = "https://dog.ceo/api/breed/";
const urlFinal = "/images/random";

async function peticion() {

    const url = "https://dog.ceo/api/breeds/list/all";

    try {
        const response = await fetch(url);
        const data = await response.json();
        mostrarRazas(data);

    } catch (error) {
        console.log(error);
    }
}

function mostrarRazas(data) {

    for (let perro in data.message) {
        const option = document.createElement("option");
        option.textContent = perro;
        select.appendChild(option);
    }
}

async function verImagen() {

    if (select.selectedIndex === 0) {
        alert("Selecciona una raza");
        return;
    }

    let raza = select.options[select.selectedIndex].text;
    let urlCompleta = urlInicio + raza + urlFinal;

    try {
        const response = await fetch(urlCompleta);
        const data = await response.json();
        img.src = data.message;

    } catch (error) {
        console.log(error);
    }
}

function limpiar() {
    img.src = imgOriginal;
    select.selectedIndex = 0;
}

btnVer.addEventListener("click", verImagen);
btnLimpiar.addEventListener("click", limpiar);

peticion();
