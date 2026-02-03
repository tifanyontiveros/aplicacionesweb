console.log("iniciando....");

const nombres=["Jose", "Miguel", "Rubi", "Maria,Fernanda"];

console.log("Recorrer el arreglo usando for simple");
for(let con =0; con < nombres.length;++con){
    console.log(nombres[con]);
}
    console.log("Recorrer el arreglo usando foreach");

    nombres.forEach(n =>{

        console.log(n);

    })


    console.log("Recorrer el arreglo usando for of e in");

    for (let nom of nombres){

        console.log(nom);
    }

    for (let nom in nombres){

        console.log(nom);
    }

    //leer un objecto que tiene un array 

    const alumnos = {

        "matricula": "2024030385",
        "nombre": "Jose Lopez",
        "materias": [" Ingles ", " Programacion ", " Base de datos "]

    }

    console.log("Mostrar datos de los objetos");

    console.log(" Matricula " + alumnos.matricula + " Nombre " + alumnos.nombre + " Materias " + alumnos.materias );
    alumnos.materias.forEach(m => {

        console.log(m);
    })


    const data = {
        animales : {
            "gatos": ["persa", "siames", "angora"],
            "perros": ["pastor aleman", "labrador", "bulldog"],
            "caballos": [ "azteca" , "arabe" , "española" ]

        }



    }
    for (let tipo in data.animales){
        console.log(tipo);

        data.animales[tipo].forEach(raza=>{
            console.log(raza);
        })
    }


   
        const url= "https://dog.ceo/api/breeds/";
        const urlFinal= "/images/random";

         async function peticion(){
            const url = "https://dog.ceo/api/breeds/list/all";
        try{
            const response = await fetch (url);
            const data = await response.json();
            mostrar(data);

        } catch(error){

            console.log(error);

        };
    }
    function mostrar(data){
     let urlImg="";

        for(let perro in data.message){
            raza = data.message[perro];

            if(raza.length >0){ 


                raza.forEach(raza=>{
                    urlImg= urlInicio + perro + "/" + raza + urlFinal;
                    console.log(urlImg);
                })
            }
             else {
                
                urlImg= urlInicio + perro + urlFinal;
                console.log(urlImg);



    }

}
    async function peticionImagen(url){

        try{

            const response = await fetch (url);
            const data = await response.json();
            mostrarUrl(data.message);

        }catch(error){console.log(error)}

    }
    function mostrarUrl(urlImg){

        console.log(urlImg);
    }

    peticion();

