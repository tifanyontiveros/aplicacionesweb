document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("btnMostrar").addEventListener("click", () => {

        const id = document.getElementById("idUsuario").value;
        const mensaje = document.getElementById("mensaje");

        const nombre = document.getElementById("nombre");
        const username = document.getElementById("username");
        const email = document.getElementById("email");
        const calle = document.getElementById("calle");
        const zipcode = document.getElementById("zipcode");
        const ciudad = document.getElementById("ciudad");

        mensaje.textContent = "";

        if (!id) {
            mensaje.textContent = "Ingresa un ID";
            return;
        }

        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(res => {
                if (!res.ok) throw new Error("No existe");
                return res.json();
            })
            .then(u => {
                nombre.value = u.name;
                username.value = u.username;
                email.value = u.email;

                // DOMICILIO (como la imagen)
                calle.value = u.address.street;
                zipcode.value = u.address.zipcode;
                ciudad.value = u.address.city;
            })
            .catch(() => {
                mensaje.textContent = "No se encontró id";

                nombre.value = "";
                username.value = "";
                email.value = "";
                calle.value = "";
                zipcode.value = "";
                ciudad.value = "";
            });
    });

});
