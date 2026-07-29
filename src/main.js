import { createMovieFilterCache } from "./cache/movieFilterCache.js";
import { exposeResilienceControls } from "./dev/resilienceConsole.js";
import { applyStaticTexts, setLanguage, t } from "./i18n.js";
import { loadPlatformServices } from "./services/platformService.js";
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

const moviesContainer = document.getElementById("shows");
const movieFilter = createMovieFilterCache();
let latestLoadId = 0;

const state = {
    catalog: [],
    movies: [],
    page: 1,
    totalPages: 1,
    search: "",
    genre: ""
};

async function loadMoviePlatform() {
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

        const catalogData = catalogResult.value;

        state.catalog = catalogData.allResults || catalogData.results || [];
        state.movies = state.genre
            ? await movieFilter.filterByGenre(state.catalog, state.genre)
            : catalogData.results || [];
        state.page = catalogData.page || 1;
        state.totalPages = catalogData.totalPages || 1;

        handleReviewsResult(reviewsResult);
        handleAdsResult(adsResult);

        renderMovies(state.movies, moviesContainer);
        updatePagination(
            state.genre ? 1 : state.page,
            state.genre ? 1 : state.totalPages
        );
    } catch (error) {
        console.error("Error en catalogo principal:", error);
        showError(moviesContainer, error.message);
        updatePagination(1, 1);
    }
}

function searchMovies(text) {
    state.search = text;
    state.genre = "";
    state.page = 1;
    loadMoviePlatform();
}

function filterByGenre(genre) {
    state.genre = genre;
    state.search = "";
    document.getElementById("busqueda").value = "";
    applyCurrentFilter();
}

function changePage(direction) {
    const nextPage = state.page + direction;

    if (nextPage < 1 || nextPage > state.totalPages) {
        return;
    }

    state.page = nextPage;
    loadMoviePlatform();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function applyCurrentFilter() {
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

function handleReviewsResult(result) {
    if (result.status === "fulfilled") {
        console.info("Resenas cargadas:", result.value);
        renderReviews(result.value);
        return;
    }

    console.warn("Fallo controlado en resenas:", result.reason);
    renderInfrastructureWarning(t("reviewsDown"));
}

function handleAdsResult(result) {
    if (result.status === "fulfilled") {
        renderAds(result.value);
        return;
    }

    console.warn("Fallo controlado en anuncios:", result.reason);
    renderInfrastructureWarning(t("adsDown"));
}

function setupEvents() {
    let searchTimer;

    moviesContainer.addEventListener("click", event => {
        const card = event.target.closest(".card");

        if (!card) return;

        const movie = state.movies.find(
            item => String(item.id) === card.dataset.id
        );

        if (!movie) return;

        if (event.target.classList.contains("btn-favorito")) {
            const isFavorite = toggleFavorite(movie.id);
            event.target.classList.toggle("activo", isFavorite);
            event.target.innerHTML = isFavorite ? "&hearts;" : "&#9825;";
            return;
        }

        openMovieModal(movie);
    });

    document
        .getElementById("cerrar-modal")
        .addEventListener("click", closeMovieModal);

    document.getElementById("modal").addEventListener("click", event => {
        if (event.target.id === "modal") {
            closeMovieModal();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMovieModal();
        }
    });

    document.getElementById("form-busqueda").addEventListener("submit", event => {
        event.preventDefault();

        const text = document.getElementById("busqueda").value.trim();
        searchMovies(text);
        markActiveCategory("");
    });

    document.getElementById("busqueda").addEventListener("input", event => {
        clearTimeout(searchTimer);

        searchTimer = setTimeout(() => {
            searchMovies(event.target.value.trim());
            markActiveCategory("");
        }, 500);
    });

    document.querySelectorAll(".categoria").forEach(button => {
        button.addEventListener("click", () => {
            const genre = button.dataset.genero;

            markActiveCategory(genre);
            filterByGenre(genre);
        });
    });

    document.getElementById("pagina-anterior").addEventListener("click", () => {
        changePage(-1);
    });

    document.getElementById("pagina-siguiente").addEventListener("click", () => {
        changePage(1);
    });

    document.getElementById("idioma").addEventListener("change", event => {
        setLanguage(event.target.value);
        applyStaticTexts();
        renderMovies(state.movies, moviesContainer);
        updatePagination(state.page, state.totalPages);
    });
}

function markActiveCategory(genre) {
    document.querySelectorAll(".categoria").forEach(button => {
        button.classList.toggle(
            "activa",
            button.dataset.genero === genre
        );
    });
}

applyStaticTexts();
setupEvents();
exposeResilienceControls({ reload: loadMoviePlatform });
loadMoviePlatform();
