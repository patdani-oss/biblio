let libros = JSON.parse(
    localStorage.getItem("libros")
);

if(!libros){

    libros = [

    {
        titulo:"Alicia en el País de las Maravillas",
        categoria:"fantasia",
        imagen:"https://i.postimg.cc/R0YYSQZy/alicia.jpg",
        pdf:"https://edebe.com/materiales/primeroscapitulos/Alicia%20en%20el%20pais%20de%20las%20maravillas.pdf",
        disponiblePdf:true
    },

    {
        titulo:"El Alquimista",
        categoria:"novela",
        imagen:"https://i.postimg.cc/xdnYjkyJ/images-(5).jpg",
        pdf:"https://www.mercaba.es/usa/el_alquimista_de_coelho.pdf",
        disponiblePdf:true
    },

    {
        titulo:"El Principito",
        categoria:"infantil",
        imagen:"https://i.postimg.cc/1zwc0xyR/images-(1).jpg",
        disponiblePdf:false
    },

    {
        titulo:"Drácula",
        categoria:"terror",
        imagen:"https://i.postimg.cc/SsDfQmdK/dracu.jpg",
        disponiblePdf:false
    },

    {
        titulo:"Charlie y la fábrica de chocolate",
        categoria:"infantil",
        imagen:"https://i.postimg.cc/tgVtBTVz/9788491221166-charlie-y-la-fabrica-de-chocolate.jpg",
        disponiblePdf:false
    },

    {
        titulo:"Las Crónicas de Narnia",
        categoria:"infantil",
        imagen:"https://i.postimg.cc/Vks1xt7d/images-(3).jpg",
        disponiblePdf:false
    },

    {
        titulo:"Orgullo y Prejuicio",
        categoria:"novela",
        imagen:"https://i.postimg.cc/DZKM4f1D/orgullo.webp",
        pdf:"https://web.seducoahuila.gob.mx/biblioweb/upload/orgullo_y_prejuicio.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Canciones para Paula",
        categoria:"romance",
        imagen:"https://i.postimg.cc/BZ1rtXxH/images.png",
        disponiblePdf:false
    },

    {
        titulo:"1984",
        categoria:"novela",
        imagen:"https://i.postimg.cc/XYNGspd9/67c9014aec833f3b2ef2952e6e6cd56a.webp",
        pdf:"https://www.philosophia.cl/biblioteca/orwell/1984.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Coraline",
        categoria:"terror",
        imagen:"https://i.postimg.cc/4dSt6RWG/0ba9cadc466f5329d6abf5a68d76cd1a.webp",
        disponiblePdf:false
    },

    {
        titulo:"El monje que vendió su Ferrari",
        categoria:"desarrollo personal",
        imagen:"https://i.postimg.cc/mkPkBcNg/8e51be9cfe480ca9eb5d6429e19d1c86.webp",
        disponiblePdf:false
    },

    {
        titulo:"Spiderman: Into the Spider-Verse",
        categoria:"comic",
        imagen:"https://i.postimg.cc/XYBQzxRr/into-the-spider-verse-as-a-comic-book-cover-miles-first-v0-dxb6efk6fkn81.webp",
        disponiblePdf:false
    },

    {
        titulo:"El Hobbit",
        categoria:"fantasia",
        imagen:"https://i.postimg.cc/YqKCshKF/c6cc0d544da7e4c54e0ae464d7ffcbcd.webp",
        pdf:"https://ia903403.us.archive.org/7/items/ColeccionLiteratura1/Tolkien-ElHobbitIlustradoPorJemimaCatlin.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Yo antes de ti",
        categoria:"romance",
        imagen:"https://i.postimg.cc/W1SKxrPn/images-(6).jpg",
        disponiblePdf:false
    },

    {
        titulo:"Eragon",
        categoria:"fantasia",
        imagen:"https://i.postimg.cc/6qCmgc2Z/ed24c38360cef1cc1d7cbb81db98c99b.webp",
        pdf:"https://bvpadreseijas.wordpress.com/wp-content/uploads/2013/05/legado.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Padre Rico, Padre Pobre",
        categoria:"desarrollo personal",
        imagen:"https://i.postimg.cc/wTSyxkGC/images-(4).jpg",
        pdf:"https://www.jugandoainvertir.com.ar/descargas/Padre-Rico-Padre-Pobre.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Romeo y Julieta",
        categoria:"romance",
        imagen:"https://i.postimg.cc/nhMBRzQd/ba694cd6db3336d0fd36e75377399269.webp",
        pdf:"https://www.suneo.mx/literatura/subidas/William%20Shakespeare%20Romeo%20y%20Julieta.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Frankenstein",
        categoria:"terror",
        imagen:"https://i.postimg.cc/RZsYnNwR/descarga-(3).jpg",
        pdf:"https://cdn.pruebat.org/libros/pdf/Frankenstein.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Pinocho",
        categoria:"infantil",
        imagen:"https://i.postimg.cc/HxGCS2Hy/pinocho.jpg",
        disponiblePdf:false
    },

    {
        titulo:"Batman: Año Uno",
        categoria:"comic",
        imagen:"https://i.postimg.cc/MTmsYThj/b77feb637113d8cb6726a7503f047084.webp",
        pdf:"https://files.addictbooks.com/wp-content/uploads/2023/11/Batman-Year-one.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Los 7 hábitos de la gente altamente efectiva",
        categoria:"desarrollo personal",
        imagen:"https://i.postimg.cc/W4PP4DVy/29cf60dee31bbf0136c1bf091dbb8fdf.webp",
        pdf:"https://www.colomos.ceti.mx/documentos/goe/los7HabitosGenteAltamenteEfectiva.pdf",
        disponiblePdf:true
    },


    {
        titulo:"Cien años de soledad",
        categoria:"novela",
        imagen:"https://i.postimg.cc/PfVQBrNR/100_años.webp",
        disponiblePdf:false
    },

    {
        titulo:"Maus",
        categoria:"comic",
        imagen:"https://i.postimg.cc/ZKpwzN6g/adc173845b63a1ec21ff36c123cd3a36.webp",
        pdf:"https://bibliocraincoed.wordpress.com/wp-content/uploads/2020/03/maus-comic-1.pdf",
        disponiblePdf:true
    },

    {
        titulo:"El Resplandor",
        categoria:"terror",
        imagen:"https://i.postimg.cc/SxMdLFQk/resplandor.jpg",
        pdf:"https://gualeguaychu.gov.ar/apps/dashboard/ftp/biblioteca/45/45.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Cómo ganar amigos e influir sobre las personas",
        categoria:"desarrollo personal",
        imagen:"https://i.postimg.cc/KjW6hjQW/e339757d7a58ac21834353afbb40f433.webp",
        pdf:"https://ia803207.us.archive.org/11/items/libro-carnegie-dale-como-ganar-amigos-e-influir-en-las-personas_202005/LIBRO_CarnegieDale_%20Co%CC%81mo%20ganar%20amigos%20e%20influir%20en%20las%20personas.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Cómo ganar amigos e influir sobre las personas",
        categoria:"desarrollo personal",
        imagen:"https://i.postimg.cc/KjW6hjQW/e339757d7a58ac21834353afbb40f433.webp",
        pdf:"https://ia803207.us.archive.org/11/items/libro-carnegie-dale-como-ganar-amigos-e-influir-en-las-personas_202005/LIBRO_CarnegieDale_%20Co%CC%81mo%20ganar%20amigos%20e%20influir%20en%20las%20personas.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Después de Ti",
        categoria:"juvenil",
        imagen:"https://i.postimg.cc/DyCHpTKn/misma_estrella.webp",
        pdf:"https://www.afanion.org/wp-content/uploads/Bajo-la-misma-Estrella.pdf",
        disponiblePdf:true
    },

    {
        titulo:"Watchmen",
        categoria:"comic",
        imagen:"https://i.postimg.cc/d0t6CSgM/4d1a6c56ffdd4d6916dcb5f6d3158459.webp",
        pdf:"https://bibliotecavecina.wordpress.com/wp-content/uploads/2015/06/watchmen-01.pdf",
        disponiblePdf:true
    },

        {
            titulo:"Harry Potter y la piedra filosofal",
            categoria:"fantasia",
            imagen:"https://i.postimg.cc/tRhj7kwV/images-(2).jpg",
            pdf:"https://biblioteca-digital.universidadcolumbia.edu.mx/acervo/LITERATURA/Harry_Potter_y_la_Piedra_Filosofal-J_K_Rowling.pdf",
            disponiblePdf:true
        }

    ];

    localStorage.setItem(
        "libros",
        JSON.stringify(libros)
    );
}

function mostrarLibros(lista){

    let contenedor =
        document.getElementById("contenedorLibros");

    contenedor.innerHTML = "";

    lista.forEach(libro => {

        contenedor.innerHTML += `

<div class="libro">

    <img src="${libro.imagen}">

    <h3>
    ${libro.titulo}
</h3>

<p>
    Categoría:
    ${libro.categoria}
</p>

<span class="disponible">

                ${
    libro.disponiblePdf

        ?

        "● Disponible PDF"

        :

        "● Disponible para reserva"
}

            </span>

<div class="botones">

    ${
    libro.disponiblePdf

        ?

        `
                    <a href="${libro.pdf}"
                       target="_blank"
                       style="width:100%;">

                        <button class="btn-pdf">

                            📖 Leer PDF

                        </button>

                    </a>
                    `

        :

        `
                    <button class="btn-reservar"
onclick='reservarLibro(${JSON.stringify(libro)})'>

    🔖 Reservar

</button>
                    `
}

</div>

</div>

`;
    });
}

function buscarLibro(){

    let texto = document
        .getElementById("buscador")
        .value
        .toLowerCase();

    let filtrados = libros.filter(libro =>

        libro.titulo
            .toLowerCase()
            .includes(texto)

    );

    mostrarLibros(filtrados);
}

function filtrarCategoria(){

    let categoria = document
        .getElementById("categoria")
        .value;

    if(categoria == "todos"){

        mostrarLibros(libros);

        return;
    }

    let filtrados = libros.filter(libro =>

        libro.categoria == categoria

    );

    mostrarLibros(filtrados);
}

function cerrarSesion(){

    localStorage.removeItem("tipoUsuario");

    window.location.href =
        "../index.html";
}

function actualizarLibros(){

    libros = JSON.parse(
        localStorage.getItem("libros")
    ) || libros;

    mostrarLibros(libros);
}

function reservarLibro(libro){

    let seleccionados =
        JSON.parse(
            localStorage.getItem("librosSeleccionados")
        ) || [];

    let existe = seleccionados.some(
        l => l.titulo === libro.titulo
    );

    if(existe){

        alert(
            "Este libro ya fue seleccionado."
        );

        return;
    }

    if(seleccionados.length >= 3){

        alert(
            "Solo puedes seleccionar hasta 3 libros."
        );

        return;
    }

    seleccionados.push(libro);

    localStorage.setItem(
        "librosSeleccionados",
        JSON.stringify(seleccionados)
    );

    window.location.href =
        "reservas.html";
}

actualizarLibros();

