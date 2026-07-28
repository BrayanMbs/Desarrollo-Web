import {
    esFavorito
} from "./favoritos.js";



export function crearTarjeta(
    pelicula,
    index
) {


    const tarjeta =
        document.createElement(
            "article"
        );


    tarjeta.className =
        "card";


    tarjeta.dataset.index =
        index;


    tarjeta.dataset.id =
        pelicula.id;



    const favorito =
        esFavorito(
            pelicula.id
        );



    tarjeta.innerHTML = `

        <img
            src="${pelicula.image}"
            alt="${pelicula.title}"
        >


        <div class="card-info">

            <h2>
                ${pelicula.title}
            </h2>

            <p>
                Año:
                ${pelicula.release_date}
            </p>

            <p>
                Director:
                ${pelicula.director}
            </p>

        </div>


        <button
            class="btn-favorito
            ${favorito ? "activo" : ""}"
            data-id="${pelicula.id}"
        >

            ${favorito ? "❤️" : "🤍"}

        </button>

    `;


    return tarjeta;

}




export function renderizarPeliculas(
    peliculas,
    contenedor
) {


    contenedor.innerHTML = "";


    if (
        peliculas.length === 0
    ) {

        contenedor.innerHTML = `
            <p>
                No hay películas
                en esta categoría.
            </p>
        `;

        return;

    }


    const fragmento =
        document.createDocumentFragment();


    peliculas.forEach(
        (pelicula, index) => {

            fragmento.appendChild(
                crearTarjeta(
                    pelicula,
                    index
                )
            );

        }
    );


    contenedor.appendChild(
        fragmento
    );

}


export function abrirModal(
    pelicula
) {

    document.getElementById(
        "modal-imagen"
    ).src =
        pelicula.image;


    document.getElementById(
        "modal-titulo"
    ).textContent =
        pelicula.title;


    document.getElementById(
        "modal-anio"
    ).textContent =
        pelicula.release_date;


    document.getElementById(
        "modal-director"
    ).textContent =
        pelicula.director;


    document.getElementById(
        "modal-descripcion"
    ).textContent =
        pelicula.description;


    document.getElementById(
        "modal"
    ).classList.add(
        "visible"
    );

}

export function cerrarModal() {

    document.getElementById(
        "modal"
    ).classList.remove(
        "visible"
    );

}