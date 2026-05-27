function cargarReservas(){

    let libros =
        JSON.parse(
            localStorage.getItem("librosSeleccionados")
        ) || [];

    let contenedor =
        document.getElementById("listaReservas");

    let resumen =
        document.getElementById("totalLibros");

    contenedor.innerHTML = "";

    if(libros.length == 0){

        contenedor.innerHTML = `

        <div class="libro-reserva">

            <div>

                <h3>
                    No hay libros seleccionados
                </h3>

                <p>
                    Ve al catálogo y selecciona un libro.
                </p>

            </div>

        </div>

        `;

        resumen.innerHTML =
            "Total de libros: 0";

        return;
    }

    libros.forEach((libro, indice) => {

        contenedor.innerHTML += `

        <div class="libro-reserva">

            <img src="${libro.imagen}">

            <div>

                <h3>
                    ${libro.titulo}
                </h3>

                <p>
                    Categoría:
                    ${libro.categoria}
                </p>

            </div>

            <button
                class="btn-eliminar"
                onclick="eliminarLibro(${indice})">

                ❌

            </button>

        </div>

        `;

    });

    resumen.innerHTML =
        "Total de libros: " +
        libros.length;
}

function eliminarLibro(indice){

    let libros =
        JSON.parse(
            localStorage.getItem("librosSeleccionados")
        ) || [];

    libros.splice(indice, 1);

    localStorage.setItem(
        "librosSeleccionados",
        JSON.stringify(libros)
    );

    cargarReservas();
}

function confirmarReserva(){

    let nombre =
        document.querySelectorAll(".input")[0].value;

    let dni =
        document.querySelectorAll(".input")[1].value;

    let telefono =
        document.querySelectorAll(".input")[2].value;

    let correo =
        document.querySelectorAll(".input")[3].value;

    let fechaRecojo =
        document.querySelectorAll(".input")[4].value;

    let libros =
        JSON.parse(
            localStorage.getItem("librosSeleccionados")
        ) || [];

    if(
        nombre == "" ||
        dni == "" ||
        telefono == "" ||
        correo == "" ||
        fechaRecojo == ""
    ){

        alert(
            "Complete todos los campos."
        );

        return;
    }

    if(libros.length == 0){

        alert(
            "No tiene libros seleccionados."
        );

        return;
    }

    let reservas =
        JSON.parse(
            localStorage.getItem("reservas")
        ) || [];

    libros.forEach(libro => {

        reservas.push({

            usuario: nombre,

            dni: dni,

            telefono: telefono,

            correo: correo,

            libro: libro.titulo,

            imagen: libro.imagen,

            categoria: libro.categoria,

            fechaRecojo: fechaRecojo,

            fechaSolicitud:
                new Date().toLocaleDateString(),

            estado:
                "Pendiente",

            mensaje:
                ""

        });

    });

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    localStorage.removeItem(
        "librosSeleccionados"
    );

    alert(
        "✅ Reserva registrada correctamente."
    );

    location.reload();
}

function mostrarMisReservas(){

    let reservas =
        JSON.parse(
            localStorage.getItem("reservas")
        ) || [];

    let nombreUsuario =
        localStorage.getItem(
            "nombreUsuario"
        );

    let contenedor =
        document.getElementById(
            "misReservas"
        );

    contenedor.innerHTML = "";

    let misReservas =
        reservas.filter(reserva =>

            reserva.usuario ==
            nombreUsuario

        );

    if(misReservas.length == 0){

        contenedor.innerHTML = `

        <div class="card-mensaje">

            No tienes reservas registradas.

        </div>

        `;

        return;
    }

    misReservas.forEach(reserva => {

        let color = "#f39c12";

        if(
            reserva.estado ==
            "Listo para recoger"
        ){

            color = "#27ae60";
        }

        if(
            reserva.estado ==
            "Entregado"
        ){

            color = "#3498db";
        }

        contenedor.innerHTML += `

        <div class="mi-reserva">

            <img
            src="${reserva.imagen}">

            <div>

                <h3>
                    ${reserva.libro}
                </h3>

                <p>

                    Estado:

                    <span
                    style="
                    color:${color};
                    font-weight:bold;
                    ">

                    ${reserva.estado}

                    </span>

                </p>

                <p>

                    Fecha de recojo:

                    ${reserva.fechaRecojo}

                </p>

                ${
            reserva.mensaje
                ?
                `
                    <div class="mensaje-admin">

                        <strong>

                        Mensaje del administrador:

                        </strong>

                        <br>

                        ${reserva.mensaje}

                    </div>
                    `
                :
                ""
        }

            </div>

        </div>

        `;
    });

}

cargarReservas();
mostrarMisReservas();