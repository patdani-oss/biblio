function mensajeLogin(){

    alert(
        "Debes iniciar sesión o registrarte para acceder."
    );

    window.location.href =
        "pages/login.html";
}

function explorarCategoria(categoria){

    alert(
        "Debes iniciar sesión para explorar la categoría: " +
        categoria
    );

    window.location.href =
        "pages/login.html";
}

document.addEventListener(
    "DOMContentLoaded",
    function(){

        console.log(
            "Biblioteca Virtual cargada correctamente"
        );

    }
);