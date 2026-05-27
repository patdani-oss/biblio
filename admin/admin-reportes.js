let reportes =
    JSON.parse(
        localStorage.getItem("reportes")
    ) || [];

let indiceActual = -1;

function mostrarReportes(){

    let lista =
        document.getElementById(
            "listaReportes"
        );

    lista.innerHTML = "";

    reportes.forEach((reporte,index)=>{

        lista.innerHTML += `

        <div class="reporte"
             onclick="verReporte(${index})">

            <h3>
                ${reporte.asunto}
            </h3>

            <p>
                ${reporte.descripcion}
            </p>

            <span class="estado">

                ${reporte.estado}

            </span>

        </div>

        `;

    });

}

function verReporte(index){

    indiceActual = index;

    let reporte = reportes[index];

    document.getElementById(
        "detalleReporte"
    ).innerHTML = `

        <p>
            <strong>Asunto:</strong>
            ${reporte.asunto}
        </p>

        <p>
            <strong>Descripción:</strong>
            ${reporte.descripcion}
        </p>

        <p>
            <strong>Fecha:</strong>
            ${reporte.fecha || ""}
        </p>

        <p>
            <strong>Hora:</strong>
            ${reporte.hora || ""}
        </p>

        <p>
            <strong>Estado actual:</strong>
            ${reporte.estado}
        </p>

        <select id="nuevoEstado">

            <option value="Enviado">
                Enviado
            </option>

            <option value="En revisión">
                En revisión
            </option>

            <option value="Resuelto">
                Resuelto
            </option>

            <option value="Rechazado">
                Rechazado
            </option>

        </select>

        <textarea
            id="respuesta"
            placeholder="Respuesta al usuario">${reporte.respuesta || ""}</textarea>

        <button onclick="guardarCambios()">

            Guardar cambios

        </button>

    `;

    document.getElementById(
        "nuevoEstado"
    ).value = reporte.estado;

}

function guardarCambios(){

    if(indiceActual == -1){

        return;
    }

    reportes[indiceActual].estado =
        document.getElementById(
            "nuevoEstado"
        ).value;

    reportes[indiceActual].respuesta =
        document.getElementById(
            "respuesta"
        ).value;

    localStorage.setItem(
        "reportes",
        JSON.stringify(reportes)
    );

    alert(
        "Cambios guardados"
    );

    mostrarReportes();

    verReporte(indiceActual);

}

mostrarReportes();