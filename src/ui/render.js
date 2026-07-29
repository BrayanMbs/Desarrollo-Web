import { t } from "../i18n.js";

const POSTER_FALLBACK =
    "https://static.tvmaze.com/images/no-img/no-img-portrait-text.png";

let favoriteIds = [];

export function showLoading(container) {
    container.innerHTML = `
        <div class="estado">
            <div class="spinner" aria-hidden="true"></div>
            <p>${t("loading")}</p>
        </div>
    `;
}

export function showError(container, message = t("loadError")) {
    container.innerHTML = `
        <div class="estado estado-error">
            <p>${message}</p>
        </div>
    `;
}

export function clearSecondaryPanels() {
    document.getElementById("avisos-servicios").innerHTML = "";
    document.getElementById("resenas").innerHTML = "";
    document.getElementById("anuncios").innerHTML = "";
}

export function renderInfrastructureWarning(message) {
    const container = document.getElementById("avisos-servicios");
    const warning = document.createElement("p");

    warning.className = "aviso-servicio";
    warning.textContent = message;
    container.appendChild(warning);
}

export function renderAds(ads = []) {
    const container = document.getElementById("anuncios");

    if (!ads.length) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = ads
        .map(ad => `
            <article class="anuncio-card">
                <img src="${ad.image}" alt="${ad.title}" loading="lazy">

                <div class="anuncio-info">
                    <span>${ad.tag}</span>
                    <h2>${ad.title}</h2>
                    <p>${ad.text}</p>
                    <button type="button">${ad.cta}</button>
                </div>
            </article>
        `)
        .join("");
}

export function renderReviews(reviews = []) {
    const container = document.getElementById("resenas");

    if (!reviews.length) {
        container.innerHTML = "";
        return;
    }

    container.innerHTML = reviews
        .map(review => `
            <article class="resena-card">
                <div class="resena-avatar" aria-hidden="true">
                    ${review.author.charAt(0)}
                </div>

                <div class="resena-contenido">
                    <div class="resena-encabezado">
                        <strong>${review.author}</strong>
                        <span>${review.role}</span>
                    </div>

                    <div class="resena-rating" aria-label="${review.rating} de 5">
                        ${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}
                    </div>

                    <p>${review.text}</p>
                </div>
            </article>
        `)
        .join("");
}

export function renderMovies(movies, container) {
    container.innerHTML = "";

    if (!movies.length) {
        container.innerHTML = `
            <div class="estado">
                <p>${t("noResults")}</p>
            </div>
        `;
        return;
    }

    const fragment = document.createDocumentFragment();

    movies.forEach(movie => {
        fragment.appendChild(createMovieCard(movie));
    });

    container.appendChild(fragment);
}

export function updatePagination(page, totalPages) {
    const currentPage = document.getElementById("pagina-actual");
    const total = document.getElementById("total-paginas");
    const previous = document.getElementById("pagina-anterior");
    const next = document.getElementById("pagina-siguiente");

    currentPage.textContent = page;
    total.textContent = totalPages;
    previous.disabled = page <= 1;
    next.disabled = page >= totalPages;
}

export function toggleFavorite(id) {
    const position = favoriteIds.indexOf(id);
    let isFavorite;

    if (position === -1) {
        favoriteIds.push(id);
        isFavorite = true;
    } else {
        favoriteIds.splice(position, 1);
        isFavorite = false;
    }

    document.getElementById("contador-favoritos").textContent =
        favoriteIds.length;

    return isFavorite;
}

export function openMovieModal(movie) {
    const modal = document.getElementById("modal");
    const image = document.getElementById("modal-imagen");

    image.src = getPoster(movie);
    image.alt = movie.name || t("noPoster");

    document.getElementById("modal-titulo").textContent =
        movie.name || t("notAvailable");

    document.getElementById("modal-fecha").textContent =
        movie.premiered || t("noDate");

    document.getElementById("modal-puntuacion").textContent =
        movie.rating?.average || t("noVotes");

    document.getElementById("modal-idioma").textContent =
        movie.language || t("notAvailable");

    document.getElementById("modal-generos").textContent =
        movie.genres?.length ? movie.genres.join(", ") : t("notAvailable");

    document.getElementById("modal-estado").textContent =
        movie.status || t("notAvailable");

    document.getElementById("modal-descripcion").textContent =
        cleanHtml(movie.summary) || t("noSummary");

    modal.classList.add("visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-abierto");
}

export function closeMovieModal() {
    const modal = document.getElementById("modal");

    modal.classList.remove("visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-abierto");
}

function createMovieCard(movie) {
    const card = document.createElement("article");
    const isFavorite = favoriteIds.includes(movie.id);

    card.className = "card";
    card.dataset.id = movie.id;

    card.innerHTML = `
        <img
            class="poster"
            src="${getPoster(movie)}"
            alt="${movie.name || t("noPoster")}"
            loading="lazy"
        >

        <div class="card-info">
            <h2>${movie.name || t("notAvailable")}</h2>
            <p>${t("premiered")}: ${movie.premiered || t("noDate")}</p>
            <p>${t("rating")}: ${movie.rating?.average || t("noVotes")}</p>
            <p>${t("genres")}: ${
                movie.genres?.length ? movie.genres.join(", ") : t("notAvailable")
            }</p>
        </div>

        <button
            class="btn-favorito ${isFavorite ? "activo" : ""}"
            type="button"
            data-id="${movie.id}"
            aria-label="${t("addFavorite")}"
        >
            ${isFavorite ? "&hearts;" : "&#9825;"}
        </button>
    `;

    return card;
}

function getPoster(movie) {
    return movie.image?.medium || movie.image?.original || POSTER_FALLBACK;
}

function cleanHtml(text = "") {
    const temporary = document.createElement("div");
    temporary.innerHTML = text;
    return temporary.textContent.trim();
}
