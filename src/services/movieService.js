const BASE_URL = "https://api.tvmaze.com";
const MIN_LOADING_TIME = 500;
const LOCAL_LIMIT = 24;

export async function fetchMovies({
    page = 1,
    search = ""
} = {}) {
    const endpoint = search.trim()
        ? `${BASE_URL}/search/shows?q=${encodeURIComponent(search.trim())}`
        : `${BASE_URL}/shows?page=${page - 1}`;

    const [response] = await Promise.all([
        fetch(endpoint),
        wait(MIN_LOADING_TIME)
    ]);

    if (!response.ok) {
        throw new Error("No se pudo consultar el catalogo de peliculas");
    }

    const data = await response.json();
    const movies = normalizeMovies(data, Boolean(search.trim()));

    return {
        results: movies.slice(0, LOCAL_LIMIT),
        allResults: movies,
        page,
        totalPages: search.trim() ? 1 : page + 1
    };
}

function normalizeMovies(data, isSearch) {
    if (isSearch) {
        return data.map(result => result.show);
    }

    return data;
}

function wait(milliseconds) {
    return new Promise(resolve => {
        setTimeout(resolve, milliseconds);
    });
}
