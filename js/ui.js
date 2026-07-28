import {
    esFavorito
} from "./favoritos.js";

import {
    t
} from "./i18n.js";

const POSTER_FALLBACK =
    "https://static.tvmaze.com/images/no-img/no-img-portrait-text.png";

export function mostrarCarga(contenedor) {
    contenedor.innerHTML = `
        <div class="estado">
            <div class="spinner" aria-hidden="true"></div>
            <p>${t("cargando")}</p>
        </div>
    `;
}

export function mostrarError(contenedor, mensaje = t("errorCarga")) {
    contenedor.innerHTML = `
        <div class="estado estado-error">
            <p>${mensaje || t("errorCarga")}</p>
        </div>
    `;
}

export function renderizarShows(shows, contenedor) {
    contenedor.innerHTML = "";

    if (!shows.length) {
        contenedor.innerHTML = `
            <div class="estado">
                <p>${t("sinResultados")}</p>
            </div>
        `;
        return;
    }

    const fragmento = document.createDocumentFragment();

    shows.forEach(show => {
        fragmento.appendChild(crearTarjeta(show));
    });

    contenedor.appendChild(fragmento);
}

export function actualizarPaginacion(pagina, totalPaginas) {
    const paginaActual = document.getElementById("pagina-actual");
    const total = document.getElementById("total-paginas");
    const anterior = document.getElementById("pagina-anterior");
    const siguiente = document.getElementById("pagina-siguiente");

    paginaActual.textContent = pagina;
    total.textContent = totalPaginas;
    anterior.disabled = pagina <= 1;
    siguiente.disabled = pagina >= totalPaginas;
}

export function abrirModal(show) {
    const modal = document.getElementById("modal");
    const imagen = document.getElementById("modal-imagen");

    imagen.src = obtenerPoster(show);
    imagen.alt = show.name || t("sinPoster");

    document.getElementById("modal-titulo").textContent =
        show.name || t("noDisponible");

    document.getElementById("modal-fecha").textContent =
        show.premiered || t("sinFecha");

    document.getElementById("modal-puntuacion").textContent =
        show.rating?.average || t("sinVotos");

    document.getElementById("modal-idioma").textContent =
        show.language || t("noDisponible");

    document.getElementById("modal-generos").textContent =
        show.genres?.length ? show.genres.join(", ") : t("noDisponible");

    document.getElementById("modal-estado").textContent =
        show.status || t("noDisponible");

    document.getElementById("modal-descripcion").textContent =
        limpiarHtml(show.summary) || t("sinSinopsis");

    modal.classList.add("visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-abierto");
}

export function cerrarModal() {
    const modal = document.getElementById("modal");

    modal.classList.remove("visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-abierto");
}

function crearTarjeta(show) {
    const tarjeta = document.createElement("article");
    const favorito = esFavorito(show.id);

    tarjeta.className = "card";
    tarjeta.dataset.id = show.id;

    tarjeta.innerHTML = `
        <img
            class="poster"
            src="${obtenerPoster(show)}"
            alt="${show.name || t("sinPoster")}"
            loading="lazy"
        >

        <div class="card-info">
            <h2>${show.name || t("noDisponible")}</h2>
            <p>${t("estrenada")}: ${show.premiered || t("sinFecha")}</p>
            <p>${t("puntuacion")}: ${show.rating?.average || t("sinVotos")}</p>
            <p>${t("generos")}: ${
                show.genres?.length ? show.genres.join(", ") : t("noDisponible")
            }</p>
        </div>

        <button
            class="btn-favorito ${favorito ? "activo" : ""}"
            type="button"
            data-id="${show.id}"
            aria-label="${t("agregarFavorito")}"
        >
            ${favorito ? "&hearts;" : "♡"}
        </button>
    `;

    return tarjeta;
}

function obtenerPoster(show) {
    return show.image?.medium || show.image?.original || POSTER_FALLBACK;
}

function limpiarHtml(texto = "") {
    const temporal = document.createElement("div");
    temporal.innerHTML = texto;
    return temporal.textContent.trim();
}
