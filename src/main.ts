import { createMovieFilterCache } from "./cache/movieFilterCache.js";
import { exposeResilienceControls } from "./dev/resilienceConsole.js";
import type { PromotionalAd } from "./entities/promotional-advertisement.entity.js";
import type { Movie, MovieCatalog } from "./entities/movie.entity.js";
import type { UserReview } from "./entities/review.entity.js";
import { applyStaticTexts, setLanguage, t } from "./i18n.js";
import { loadPlatformServices } from "./services/platform.service.js";
import {
    clearSecondaryPanels,
    closeMovieModal,
    openMovieModal,
    renderAds,
    renderInfrastructureWarning,
    renderMovies,
    renderReviews,
    showError,
    showLoading,
    toggleFavorite,
    updatePagination
} from "./ui/render.js";

interface AppState {
    catalog: Movie[];
    movies: Movie[];
    page: number;
    totalPages: number;
    search: string;
    genre: string;
}

const moviesContainer = getElement("shows");
const movieFilter = createMovieFilterCache();
let latestLoadId = 0;

const state: AppState = {
    catalog: [],
    movies: [],
    page: 1,
    totalPages: 1,
    search: "",
    genre: ""
};

async function loadMoviePlatform(): Promise<void> {
    const loadId = latestLoadId + 1;
    latestLoadId = loadId;

    try {
        showLoading(moviesContainer);
        clearSecondaryPanels();

        const {
            catalogo: catalogResult,
            resenas: reviewsResult,
            anuncios: adsResult
        } = await loadPlatformServices({
            page: state.page,
            search: state.search
        });

        if (loadId !== latestLoadId) {
            console.info(`Solicitud obsoleta ignorada: ${loadId}`);
            return;
        }

        if (catalogResult.status === "rejected") {
            throw catalogResult.reason;
        }

        applyCatalog(catalogResult.value);
        handleReviewsResult(reviewsResult);
        handleAdsResult(adsResult);

        renderMovies(state.movies, moviesContainer);
        updatePagination(
            state.genre ? 1 : state.page,
            state.genre ? 1 : state.totalPages
        );
    } catch (error) {
        console.error("Error en catalogo principal:", error);
        showError(moviesContainer, getErrorMessage(error));
        updatePagination(1, 1);
    }
}

function applyCatalog(catalogData: MovieCatalog): void {
    state.catalog = catalogData.allResults;
    state.movies = state.genre ? state.catalog : catalogData.results;
    state.page = catalogData.page;
    state.totalPages = catalogData.totalPages;
}

function searchMovies(text: string): void {
    state.search = text;
    state.genre = "";
    state.page = 1;
    void loadMoviePlatform();
}

function filterByGenre(genre: string): void {
    state.genre = genre;
    state.search = "";
    getSearchInput().value = "";
    void applyCurrentFilter();
}

function changePage(direction: number): void {
    const nextPage = state.page + direction;

    if (nextPage < 1 || nextPage > state.totalPages) {
        return;
    }

    state.page = nextPage;
    void loadMoviePlatform();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function applyCurrentFilter(): Promise<void> {
    showLoading(moviesContainer);

    state.movies = await movieFilter.filterByGenre(
        state.catalog,
        state.genre
    );

    renderMovies(state.movies, moviesContainer);
    updatePagination(
        state.genre ? 1 : state.page,
        state.genre ? 1 : state.totalPages
    );
}

function handleReviewsResult(result: PromiseSettledResult<UserReview[]>): void {
    if (result.status === "fulfilled") {
        console.info("Resenas cargadas:", result.value);
        renderReviews(result.value);
        return;
    }

    console.warn("Fallo controlado en resenas:", result.reason);
    renderInfrastructureWarning(t("reviewsDown"));
}

function handleAdsResult(result: PromiseSettledResult<PromotionalAd[]>): void {
    if (result.status === "fulfilled") {
        renderAds(result.value);
        return;
    }

    console.warn("Fallo controlado en anuncios:", result.reason);
    renderInfrastructureWarning(t("adsDown"));
}

function setupEvents(): void {
    let searchTimer: number | undefined;

    moviesContainer.addEventListener("click", event => {
        const target = event.target;

        if (!(target instanceof HTMLElement)) {
            return;
        }

        const card = target.closest<HTMLElement>(".card");

        if (!card) return;

        const movie = state.movies.find(
            item => String(item.id) === card.dataset.id
        );

        if (!movie) return;

        if (target.classList.contains("btn-favorito")) {
            const isFavorite = toggleFavorite(movie.id);
            target.classList.toggle("activo", isFavorite);
            target.innerHTML = isFavorite ? "&hearts;" : "&#9825;";
            return;
        }

        openMovieModal(movie);
    });

    getButton("cerrar-modal").addEventListener("click", closeMovieModal);

    getElement("modal").addEventListener("click", event => {
        if (event.target === event.currentTarget) {
            closeMovieModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMovieModal();
        }
    });

    getForm("form-busqueda").addEventListener("submit", event => {
        event.preventDefault();

        const text = getSearchInput().value.trim();
        searchMovies(text);
        markActiveCategory("");
    });

    getSearchInput().addEventListener("input", event => {
        window.clearTimeout(searchTimer);

        const target = event.target;

        if (!(target instanceof HTMLInputElement)) {
            return;
        }

        searchTimer = window.setTimeout(() => {
            searchMovies(target.value.trim());
            markActiveCategory("");
        }, 500);
    });

    document.querySelectorAll<HTMLButtonElement>(".categoria").forEach(button => {
        button.addEventListener("click", () => {
            const genre = button.dataset.genero ?? "";

            markActiveCategory(genre);
            filterByGenre(genre);
        });
    });

    getButton("pagina-anterior").addEventListener("click", () => {
        changePage(-1);
    });

    getButton("pagina-siguiente").addEventListener("click", () => {
        changePage(1);
    });

    getSelect("idioma").addEventListener("change", event => {
        const target = event.target;

        if (!(target instanceof HTMLSelectElement)) {
            return;
        }

        setLanguage(target.value);
        applyStaticTexts();
        renderMovies(state.movies, moviesContainer);
        updatePagination(state.page, state.totalPages);
    });
}

function markActiveCategory(genre: string): void {
    document.querySelectorAll<HTMLButtonElement>(".categoria").forEach(button => {
        button.classList.toggle(
            "activa",
            button.dataset.genero === genre
        );
    });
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

function getForm(id: string): HTMLFormElement {
    const element = getElement(id);

    if (!(element instanceof HTMLFormElement)) {
        throw new Error(`El elemento ${id} debe ser un formulario`);
    }

    return element;
}

function getSearchInput(): HTMLInputElement {
    const element = getElement("busqueda");

    if (!(element instanceof HTMLInputElement)) {
        throw new Error("El elemento busqueda debe ser un input");
    }

    return element;
}

function getSelect(id: string): HTMLSelectElement {
    const element = getElement(id);

    if (!(element instanceof HTMLSelectElement)) {
        throw new Error(`El elemento ${id} debe ser un selector`);
    }

    return element;
}

function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : t("loadError");
}

applyStaticTexts();
setupEvents();
exposeResilienceControls({ reload: loadMoviePlatform });
void loadMoviePlatform();
