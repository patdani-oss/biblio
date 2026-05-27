let tipoUsuario =
    localStorage.getItem("tipoUsuario");

if (tipoUsuario !== "admin") {

    alert("Acceso denegado");

    window.location.href =
        "../index.html";
}

// =====================
// CARGAR DATOS
// =====================

let libros =
    JSON.parse(
        localStorage.getItem("libros")
    ) || [];

let usuarios =
    JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];

// Total libros

document.getElementById(
    "totalLibros"
).textContent = libros.length;

// Libros con PDF

let pdfDisponibles =
    libros.filter(libro =>

        libro.disponiblePdf === true

    ).length;

document.getElementById(
    "pdfDisponibles"
).textContent = pdfDisponibles;

// Libros reservables

let reservables =
    libros.filter(libro =>

        libro.disponiblePdf === false

    ).length;

document.getElementById(
    "librosReserva"
).textContent = reservables;

// Usuarios

document.getElementById(
    "totalUsuarios"
).textContent = usuarios.length;

// Resumen

document.getElementById(
    "librosResumen"
).textContent = libros.length;

document.getElementById(
    "usuariosResumen"
).textContent = usuarios.length;

document.getElementById(
    "pdfResumen"
).textContent = pdfDisponibles;

// =====================
// CERRAR SESIÓN
// =====================

function cerrarSesion(){

    localStorage.removeItem(
        "tipoUsuario"
    );

    window.location.href =
        "../index.html";
}