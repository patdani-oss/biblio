let tipoUsuario =
    localStorage.getItem("tipoUsuario");

if (tipoUsuario !== "usuario") {

    alert("Debes iniciar sesión");

    window.location.href =
        "../index.html";
}

function cerrarSesion(){

    localStorage.removeItem(
        "tipoUsuario"
    );

    localStorage.removeItem(
        "nombreUsuario"
    );

    window.location.href =
        "../index.html";
}