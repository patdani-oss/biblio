let libros = JSON.parse(localStorage.getItem("libros")) || [

    {
        titulo:"Alicia en el País de las Maravillas",
        categoria:"Fantasia",
        imagen:"https://picsum.photos/200/300",
        pdf:"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    }

];

function guardarStorage(){

    localStorage.setItem(
        "libros",
        JSON.stringify(libros)
    );
}

function mostrarLibros(lista = libros){

    let contenedor =
        document.getElementById("contenedorLibros");

    contenedor.innerHTML = "";

    lista.forEach((libro,index)=>{

        contenedor.innerHTML += `

        <div class="card">

            <img src="${libro.imagen}">

            <h3>
                ${libro.titulo}
            </h3>

            <p>
                ${libro.categoria}
            </p>
            
            <p class="estadoLibro">

    ${
            libro.disponiblePdf
                ? "📖 Disponible PDF"
                : "🔖 Disponible para reserva"
        }

</p>

            <div class="botones">

    <a href="${libro.pdf}"
       target="_blank"
       class="btnPdf">

       PDF

    </a>

    <button
    class="btnEstado"
    onclick="cambiarEstado(${index})">

    Estado

</button>

    <button
        class="btnEliminar"
        onclick="eliminarLibro(${index})">

        X

    </button>

</div>

        </div>

        `;
    });

    cargarCategorias();
}

function abrirModal(){

    document.getElementById("modal")
        .style.display = "flex";
}

function cerrarModal(){

    document.getElementById("modal")
        .style.display = "none";
}

function guardarLibro(){

    let titulo =
        document.getElementById("titulo").value;

    let categoria =
        document.getElementById("categoria").value;

    let imagen =
        document.getElementById("imagen").value;

    let pdf =
        document.getElementById("pdf").value;

    libros.push({

        titulo,
        categoria,
        imagen,
        pdf,
        disponiblePdf:true

    });

    guardarStorage();

    mostrarLibros();

    cerrarModal();
}

function eliminarLibro(index){

    libros.splice(index,1);

    guardarStorage();

    mostrarLibros();
}

function buscarLibro(){

    let texto =
        document.getElementById("buscador")
            .value
            .toLowerCase();

    let filtrados = libros.filter(libro=>

        libro.titulo
            .toLowerCase()
            .includes(texto)

    );

    mostrarLibros(filtrados);
}

function cargarCategorias(){

    let select =
        document.getElementById("filtroCategoria");

    let categorias = [];

    libros.forEach(libro=>{

        if(!categorias.includes(libro.categoria)){

            categorias.push(libro.categoria);
        }
    });

    select.innerHTML = `
        <option value="todos">
            Todas las categorías
        </option>
    `;

    categorias.forEach(cat=>{

        select.innerHTML += `
            <option value="${cat}">
                ${cat}
            </option>
        `;
    });
}

function filtrarCategoria(){

    let categoria =
        document.getElementById("filtroCategoria")
            .value;

    if(categoria == "todos"){

        mostrarLibros();

        return;
    }

    let filtrados = libros.filter(libro=>

        libro.categoria == categoria

    );

    mostrarLibros(filtrados);
}

function cambiarEstado(index){

    libros[index].disponiblePdf =
        !libros[index].disponiblePdf;

    guardarStorage();

    mostrarLibros();
}

mostrarLibros();