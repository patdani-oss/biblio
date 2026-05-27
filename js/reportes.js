let reportes =
    JSON.parse(
        localStorage.getItem("reportes")
    ) || [];

function enviarReporte(){

    let nombre =
        document.getElementById("nombreReporte").value;

    let descripcion =
        document.getElementById("descripcionReporte").value;

    if(nombre.trim() == "" ||
        descripcion.trim() == ""){

        alert("Complete todos los campos");

        return;
    }

    let nuevoReporte = {

        asunto: nombre,

        descripcion: descripcion,

        fecha:
            new Date().toLocaleDateString(),

        hora:
            new Date().toLocaleTimeString(),

        estado:
            "Enviado",

        respuesta: ""

    };

    reportes.push(nuevoReporte);

    localStorage.setItem(
        "reportes",
        JSON.stringify(reportes)
    );

    document.getElementById(
        "nombreReporte"
    ).value = "";

    document.getElementById(
        "descripcionReporte"
    ).value = "";

    mostrarReportes();

    alert("Reporte enviado correctamente");
}

function mostrarReportes(){

    let lista =
        document.getElementById(
            "listaReportes"
        );

    lista.innerHTML = "";

    reportes.forEach(reporte => {

        let claseEstado = "";

        if(reporte.estado == "Resuelto"){

            claseEstado = "estado-resuelto";
        }
        else if(reporte.estado == "En revisión"){

            claseEstado = "estado-revision";
        }
        else{

            claseEstado = "estado-pendiente";
        }

        lista.innerHTML += `

        <div class="reporte-card">

            <div class="reporte-info">

                <h3>
                    📄 ${reporte.asunto}
                </h3>

                <p>
                    ${reporte.descripcion}
                </p>

                <small>
                    📅 ${reporte.fecha}
                    | ⏰ ${reporte.hora}
                </small>

            </div>

            <div class="${claseEstado}">

                ${reporte.estado}

            </div>

        </div>

        `;
    });
}

mostrarReportes();