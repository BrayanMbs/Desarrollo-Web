import type { MovieCatalog } from "../entities/movie.entity.js";
interface FetchMoviesParams {
    page?: number;
    search?: string;
}
export declare function fetchMovies({ page, search }?: FetchMoviesParams): Promise<MovieCatalog>;
export {};
//# sourceMappingURL=movie.service.d.ts.map