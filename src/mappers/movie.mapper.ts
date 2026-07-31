import type { MovieCatalogEndpointDto } from "../dto/movieDto/movie-catalog-endpoint.dto.js";
import type { TvMazeSearchResultDto } from "../dto/movieDto/tv-maze-search-result.dto.js";
import type { TvMazeShowDto } from "../dto/movieDto/tv-maze-show.dto.js";
import type { Movie } from "../entities/movie.entity.js";

const POSTER_FALLBACK =
    "https://static.tvmaze.com/images/no-img/no-img-portrait-text.png";

export function mapMovieCatalogDto(data: MovieCatalogEndpointDto, isSearch: boolean): Movie[] {
    const shows = isSearch
        ? (data as TvMazeSearchResultDto[]).map(result => result.show)
        : data as TvMazeShowDto[];

    return shows.map(mapMovieDto);
}

export function mapMovieDto(show: TvMazeShowDto): Movie {
    return {
        id: Number(show.id),
        name: sanitizeText(show.name),
        language: sanitizeText(show.language),
        genres: Array.isArray(show.genres) ? show.genres.filter(Boolean) : [],
        status: sanitizeText(show.status),
        premiered: sanitizeText(show.premiered),
        summary: stripHtml(show.summary),
        rating: {
            average: typeof show.rating?.average === "number"
                ? show.rating.average
                : null
        },
        image: {
            medium: sanitizeUrl(show.image?.medium) || sanitizeUrl(show.image?.original) || POSTER_FALLBACK,
            original: sanitizeUrl(show.image?.original) || sanitizeUrl(show.image?.medium) || POSTER_FALLBACK
        }
    };
}

function sanitizeText(value: string | null | undefined): string {
    return value?.trim() || "";
}

function sanitizeUrl(value: string | null | undefined): string {
    return value?.trim() || "";
}

function stripHtml(value: string | null | undefined): string {
    const withoutTags = value?.replace(/<[^>]*>/g, " ") ?? "";
    return withoutTags.replace(/\s+/g, " ").trim();
}
