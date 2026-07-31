import type { PromotionalAd } from "../entities/promotional-advertisement.entity.js";
import type { Movie } from "../entities/movie.entity.js";
import type { UserReview } from "../entities/review.entity.js";
import { t } from "../i18n.js";

const POSTER_FALLBACK =
    "https://static.tvmaze.com/images/no-img/no-img-portrait-text.png";

let favoriteIds: number[] = [];

export function showLoading(container: HTMLElement): void {
    container.innerHTML = `
        <div class="estado">
            <div class="spinner" aria-hidden="true"></div>
            <p>${t("loading")}</p>
        </div>
    `;
}

export function showError(container: HTMLElement, message = t("loadError")): void {
    container.innerHTML = `
        <div class="estado estado-error">
            <p>${message}</p>
        </div>
    `;
}

export function clearSecondaryPanels(): void {
    getElement("avisos-servicios").innerHTML = "";
    getElement("resenas").innerHTML = "";
    getElement("anuncios").innerHTML = "";
}

export function renderInfrastructureWarning(message: string): void {
    const container = getElement("avisos-servicios");
    const warning = document.createElement("p");

    warning.className = "aviso-servicio";
    warning.textContent = message;
    container.appendChild(warning);
}

export function renderAds(ads: PromotionalAd[] = []): void {
    const container = getElement("anuncios");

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

export function renderReviews(reviews: UserReview[] = []): void {
    const container = getElement("resenas");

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
                        ${"&#9733;".repeat(review.rating)}${"&#9734;".repeat(5 - review.rating)}
                    </div>

                    <p>${review.text}</p>
                </div>
            </article>
        `)
        .join("");
}

export function renderMovies(movies: Movie[], container: HTMLElement): void {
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

export function updatePagination(page: number, totalPages: number): void {
    const currentPage = getElement("pagina-actual");
    const total = getElement("total-paginas");
    const previous = getButton("pagina-anterior");
    const next = getButton("pagina-siguiente");

    currentPage.textContent = String(page);
    total.textContent = String(totalPages);
    previous.disabled = page <= 1;
    next.disabled = page >= totalPages;
}

export function toggleFavorite(id: number): boolean {
    const position = favoriteIds.indexOf(id);
    let isFavorite: boolean;

    if (position === -1) {
        favoriteIds.push(id);
        isFavorite = true;
    } else {
        favoriteIds.splice(position, 1);
        isFavorite = false;
    }

    getElement("contador-favoritos").textContent = String(favoriteIds.length);

    return isFavorite;
}

export function openMovieModal(movie: Movie): void {
    const modal = getElement("modal");
    const image = getImage("modal-imagen");

    image.src = getPoster(movie);
    image.alt = movie.name || t("noPoster");

    getElement("modal-titulo").textContent = movie.name || t("notAvailable");
    getElement("modal-fecha").textContent = movie.premiered || t("noDate");
    getElement("modal-puntuacion").textContent =
        movie.rating.average ? String(movie.rating.average) : t("noVotes");
    getElement("modal-idioma").textContent = movie.language || t("notAvailable");
    getElement("modal-generos").textContent =
        movie.genres.length ? movie.genres.join(", ") : t("notAvailable");
    getElement("modal-estado").textContent = movie.status || t("notAvailable");
    getElement("modal-descripcion").textContent = movie.summary || t("noSummary");

    modal.classList.add("visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-abierto");
}

export function closeMovieModal(): void {
    const modal = getElement("modal");

    modal.classList.remove("visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-abierto");
}

function createMovieCard(movie: Movie): HTMLElement {
    const card = document.createElement("article");
    const isFavorite = favoriteIds.includes(movie.id);

    card.className = "card";
    card.dataset.id = String(movie.id);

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
            <p>${t("rating")}: ${movie.rating.average || t("noVotes")}</p>
            <p>${t("genres")}: ${
                movie.genres.length ? movie.genres.join(", ") : t("notAvailable")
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

function getPoster(movie: Movie): string {
    return movie.image.medium || movie.image.original || POSTER_FALLBACK;
}

function getElement(id: string): HTMLElement {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`Elemento requerido no encontrado: ${id}`);
    }

    return element;
}

function getButton(id: string): HTMLButtonElement {
    const element = getElement(id);

    if (!(element instanceof HTMLButtonElement)) {
        throw new Error(`El elemento ${id} debe ser un boton`);
    }

    return element;
}

function getImage(id: string): HTMLImageElement {
    const element = getElement(id);

    if (!(element instanceof HTMLImageElement)) {
        throw new Error(`El elemento ${id} debe ser una imagen`);
    }

    return element;
}
