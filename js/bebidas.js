const pEror = document.getElementById('pError');
const tbody = document.getElementById('tbody');
const cmbTipo = document.getElementById('cmbTipo');
const contador = document.getElementById('contador');
const btnListar = document.getElementById('btnListar');

btnListar.addEventListener('click', peticion);

async function peticion() 
{
    let tipo = cmbTipo.value;
    let url = '';

    if(tipo === 'Alcoholic'){
        url = 'https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Alcoholic';
    }
    else if(tipo === 'Non_Alcoholic'){
        url = 'https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Non_Alcoholic';
    }
    else if(tipo === 'All'){

        url = 'https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail';
    }

    try {

        limpiarTabla();

        const response = await fetch(url);
        const data = await response.json();

        listarBebidas(data.drinks);

    } catch (error) {
        mostrarError(error,3000);
    }
}

function limpiarTabla(){
    tbody.innerHTML = '';
    contador.textContent = 0;
}

function listarBebidas(drinks){

    let total = 0;

    drinks.forEach(d => {

        const fila = document.createElement('tr');

        const tid = document.createElement('td');
        tid.textContent = d.idDrink;
        fila.appendChild(tid);

        const tnombre = document.createElement('td');
        tnombre.textContent = d.strDrink;
        fila.appendChild(tnombre);

        const timagen = document.createElement('td');
        const img = document.createElement('img');
        img.src = d.strDrinkThumb;
        img.width = 100;
        img.classList.add('img-fluid');
        timagen.appendChild(img);
        fila.appendChild(timagen);

        tbody.appendChild(fila);

        total++;
    });

    contador.textContent = total;
}

function mostrarError(mensaje,tiempo){
    pEror.textContent = mensaje;
    setTimeout(() => {
        pEror.textContent = '';
    }, tiempo);
}
