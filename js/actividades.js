let actividades =
    JSON.parse(
        localStorage.getItem("actividades")
    );

if(!actividades){

    actividades = [

        {
            nombre:"Círculo de lectura",
            fecha:"24 Mayo 2026",
            hora:"10:00 a.m. - 11:30 a.m.",
            lugar:"Sala de lectura",
            descripcion:"Comparte tus ideas y descubre nuevas perspectivas junto a otros lectores.",
            imagen:"https://images.unsplash.com/photo-1521587760476-6c12a4b040da",
            participantes:[]
        },

        {
            nombre:"Taller de escritura creativa",
            fecha:"27 Mayo 2026",
            hora:"3:00 p.m. - 5:00 p.m.",
            lugar:"Sala de talleres",
            descripcion:"Aprende técnicas para desarrollar historias y personajes.",
            imagen:"https://images.unsplash.com/photo-1455390582262-044cdead277a",
            participantes:[]
        },

        {
            nombre:"Club de lectura juvenil",
            fecha:"31 Mayo 2026",
            hora:"4:00 p.m. - 6:00 p.m.",
            lugar:"Sala juvenil",
            descripcion:"Un espacio para jóvenes lectores con dinámicas y debates.",
            imagen:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
            participantes:[]
        },

        {
            nombre:"Cine en la biblioteca",
            fecha:"02 Junio 2026",
            hora:"6:00 p.m. - 8:30 p.m.",
            lugar:"Auditorio",
            descripcion:"Disfruta de una película basada en una obra literaria.",
            imagen:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
            participantes:[]
        }

    ];

    localStorage.setItem(
        "actividades",
        JSON.stringify(actividades)
    );
}

function mostrarActividades(){

    let lista =
        document.getElementById("listaActividades");

    lista.innerHTML = "";

    actividades.forEach((actividad,index)=>{

        lista.innerHTML += `

        <div class="actividad">

            <img src="${actividad.imagen}">

            <div class="contenido-actividad">

                <h3>${actividad.nombre}</h3>

                <p>📅 ${actividad.fecha}</p>

                <p>🕒 ${actividad.hora}</p>

                <p>📍 ${actividad.lugar}</p>

                <p>${actividad.descripcion}</p>

                <button
                    onclick="participar(${index})">

                    Participar

                </button>

            </div>

        </div>

        `;
    });
}

function participar(index){

    let nombreUsuario =
        localStorage.getItem(
            "nombreUsuario"
        );

    if(!nombreUsuario){

        alert("Usuario no encontrado");
        return;
    }

    let participantes =
        actividades[index].participantes;

    if(
        participantes.includes(
            nombreUsuario
        )
    ){

        alert(
            "Ya estás inscrito en esta actividad"
        );

        return;
    }

    participantes.push(
        nombreUsuario
    );

    localStorage.setItem(
        "actividades",
        JSON.stringify(
            actividades
        )
    );

    alert(
        "✅ Inscripción realizada correctamente"
    );
}

mostrarActividades();