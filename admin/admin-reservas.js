let reservaSeleccionada = -1;

let reservas =
    JSON.parse(
        localStorage.getItem("reservas")
    ) || [];

function mostrarReservas(){

    let lista =
        document.getElementById(
            "listaReservas"
        );

    lista.innerHTML = "";

    let pendientes = 0;
    let listas = 0;
    let entregadas = 0;

    reservas.forEach((reserva, index) => {

        if(reserva.estado == "Pendiente"){
            pendientes++;
        }

        if(reserva.estado == "Listo para recoger"){
            listas++;
        }

        if(reserva.estado == "Entregado"){
            entregadas++;
        }

        let colorEstado = "";

        if(reserva.estado == "Pendiente"){
            colorEstado = "#f39c12";
        }
        else if(
            reserva.estado ==
            "Listo para recoger"
        ){
            colorEstado = "#27ae60";
        }
        else{
            colorEstado = "#3498db";
        }

        lista.innerHTML += `

<div class="card-reserva">

    <img
    class="portada-libro"
    src="${reserva.imagen}">

    <div class="info-reserva">

        <h2>
            📚 ${reserva.libro}
        </h2>

        <p>
            👤 Usuario:
            ${reserva.usuario}
        </p>

        <p>
            📧 ${reserva.correo}
        </p>

        <p>
            📞 ${reserva.telefono}
        </p>

        <p>
            📅 Solicitud:
            ${reserva.fechaSolicitud}
        </p>

        <p>
            📚 Recojo:
            ${reserva.fechaRecojo}
        </p>

        <p>
            Estado:
            <span
            style="
            color:${colorEstado};
            font-weight:bold;
            ">
            ${reserva.estado}
            </span>
        </p>

        ${
            reserva.mensaje
                ?
                `
            <div class="mensaje">

                <strong>
                    Mensaje enviado:
                </strong>

                <br>

                ${reserva.mensaje}

            </div>
            `
                :
                ""
        }

    </div>

    <div class="acciones">

        <button
        class="btn-verde"
        onclick="marcarLista(${index})">

        Listo para recoger

        </button>

        <button
        class="btn-azul"
        onclick="marcarEntregado(${index})">

        Entregado

        </button>

        <button
        class="btn-rojo"
        onclick="eliminarReserva(${index})">

        Cancelar

        </button>

        <button
        class="btn-mensaje"
        onclick="enviarMensaje(${index})">

        Mensaje

        </button>

    </div>

</div>

`;
    });

    document.getElementById(
        "totalReservas"
    ).textContent =
        reservas.length;

    document.getElementById(
        "pendientes"
    ).textContent =
        pendientes;

    document.getElementById(
        "listas"
    ).textContent =
        listas;

    document.getElementById(
        "entregadas"
    ).textContent =
        entregadas;
}

function marcarLista(index){

    reservas[index].estado =
        "Listo para recoger";

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    mostrarReservas();
}

function marcarEntregado(index){

    reservas[index].estado =
        "Entregado";

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    mostrarReservas();
}

function eliminarReserva(index){

    if(confirm(
        "¿Cancelar esta reserva?"
    )){

        reservas.splice(index,1);

        localStorage.setItem(
            "reservas",
            JSON.stringify(reservas)
        );

        mostrarReservas();
    }
}

function enviarMensaje(index){

    reservaSeleccionada = index;

    document.getElementById(
        "textoMensaje"
    ).value = "";

    document.getElementById(
        "modalMensaje"
    ).style.display = "flex";
}

function cerrarModal(){

    document.getElementById(
        "modalMensaje"
    ).style.display = "none";
}

function guardarMensaje(){

    let mensaje =
        document.getElementById(
            "textoMensaje"
        ).value;

    if(
        mensaje.trim() == ""
    ){

        alert(
            "Escribe un mensaje."
        );

        return;
    }

    reservas[
        reservaSeleccionada
        ].mensaje = mensaje;

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    cerrarModal();

    mostrarReservas();

    alert(
        "Mensaje enviado correctamente."
    );
}

function cerrarSesion(){

    localStorage.removeItem(
        "tipoUsuario"
    );

    window.location.href =
        "../index.html";
}

mostrarReservas();