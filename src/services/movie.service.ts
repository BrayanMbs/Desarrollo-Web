import type { MovieCatalogEndpointDto } from "../dto/movieDto/movie-catalog-endpoint.dto.js";
import type { MovieCatalog } from "../entities/movie.entity.js";
import { mapMovieCatalogDto } from "../mappers/movie.mapper.js";

const BASE_URL = "https://api.tvmaze.com";
const MIN_LOADING_TIME = 500;
const LOCAL_LIMIT = 24;

interface FetchMoviesParams {
    page?: number;
    search?: string;
}

export async function fetchMovies({
    page = 1,
    search = ""
}: FetchMoviesParams = {}): Promise<MovieCatalog> {
    const normalizedSearch = search.trim();
    const endpoint = search.trim()
        ? `${BASE_URL}/search/shows?q=${encodeURIComponent(normalizedSearch)}`
        : `${BASE_URL}/shows?page=${page - 1}`;

    const [response] = await Promise.all([
        fetch(endpoint),
        wait(MIN_LOADING_TIME)
    ]);

    if (!response.ok) {
        throw new Error("No se pudo consultar el catalogo de peliculas");
    }

    const data = await response.json() as MovieCatalogEndpointDto;
    const movies = mapMovieCatalogDto(data, Boolean(normalizedSearch));

    return {
        results: movies.slice(0, LOCAL_LIMIT),
        allResults: movies,
        page,
        totalPages: normalizedSearch ? 1 : page + 1
    };
}

function wait(milliseconds: number): Promise<void> {
    return new Promise(resolve => {
        setTimeout(resolve, milliseconds);
    });
}
