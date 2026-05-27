let actividades =
    JSON.parse(
        localStorage.getItem("actividades")
    ) || [];

/* =======================
   MOSTRAR ACTIVIDADES
======================= */

function mostrarActividades(){

    let contenedor =
        document.getElementById(
            "listaActividades"
        );

    contenedor.innerHTML = "";

    actividades.forEach(
        (actividad,index)=>{

            contenedor.innerHTML += `

        <div class="cardActividad">
        
         <img src="${actividad.imagen}"
         class="imagenActividad">

            <h3>
                ${actividad.nombre}
            </h3>

            <p>
                📅 ${actividad.fecha}
            </p>

            <p>
                ${actividad.descripcion}
            </p>

            <div class="botones">

                <button
                    class="btnVer"
                    onclick="verParticipantes(${index})">

                    Ver participantes

                </button>

                <button
                    class="btnEliminar"
                    onclick="eliminarActividad(${index})">

                    Eliminar

                </button>

            </div>

        </div>

        `;
        });
}

/* =======================
   MODAL
======================= */

function abrirModal(){

    document.getElementById("modal")
        .style.display = "flex";
}

function cerrarModal(){

    document.getElementById("modal")
        .style.display = "none";
}

/* =======================
   GUARDAR ACTIVIDAD
======================= */

function guardarActividad(){

    let nombre =
        document.getElementById(
            "nombre"
        ).value;

    let fecha =
        document.getElementById(
            "fecha"
        ).value;

    let descripcion =
        document.getElementById(
            "descripcion"
        ).value;

    let imagen =
        document.getElementById("imagen").value;

    if(
        nombre == "" ||
        fecha == "" ||
        descripcion == ""
    ){

        alert(
            "Complete todos los campos"
        );

        return;
    }

    actividades.push({

        nombre,
        fecha,
        descripcion,

        participantes:[]
    });

    localStorage.setItem(
        "actividades",
        JSON.stringify(
            actividades
        )
    );

    mostrarActividades();

    cerrarModal();
}

/* =======================
   ELIMINAR
======================= */

function eliminarActividad(index){

    if(
        confirm(
            "¿Eliminar actividad?"
        )
    ){

        actividades.splice(
            index,
            1
        );

        localStorage.setItem(
            "actividades",
            JSON.stringify(
                actividades
            )
        );

        mostrarActividades();
    }
}

/* =======================
   PARTICIPANTES
======================= */

function verParticipantes(index){

    let actividad =
        actividades[index];

    if(
        !actividad.participantes ||
        actividad.participantes.length == 0
    ){

        alert(
            "No hay participantes registrados."
        );

        return;
    }

    let lista = "";

    actividad.participantes.forEach(
        participante=>{

            lista +=
                participante + "\n";
        });

    alert(
        "Participantes:\n\n" +
        lista
    );
}

/* =======================
   INICIO
======================= */

mostrarActividades();