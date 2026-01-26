

const pEror = document.getElementById('pError');
const tabla = document.getElementById('tabla');
const tbody = document.getElementById('tbody');

async function peticion() 
{
    let url = 'https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Non_Alcoholic';
    try {
        const response = await fetch(url,{method: 'GET'});
        const data = await response.json();
        const drinks = data.drinks;
        listarBebidas(drinks);




    }catch (error) {
        mostrarError(error);
    }

}

function listarBebidas(drinks){
    drinks.forEach( d => {      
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
              img.alt = d.strDrink;
              img.width = 100;
               timagen.appendChild(img);
              fila.appendChild(timagen);

              tbody.appendChild(fila);

    });



    tabla.appendChild(tbody);


}

async function main(){
    await peticion();
}

function mostrarError(mensaje,tiempo){
    pEror.textContent = mensaje;
    setTimeout(() => {
        pEror.textContent = '';
    }, tiempo);
}

document.addEventListener('DOMContentLoaded', main);