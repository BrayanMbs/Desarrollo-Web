import type { Movie } from "../entities/movie.entity.js";
interface FilterStats {
    hits: number;
    misses: number;
    lastKey: string;
    lastSource: string;
}
export interface MovieFilterCache {
    filterByGenre(movies: Movie[], genre: string): Promise<Movie[]>;
    getStats(): FilterStats & {
        entries: number;
    };
}
export declare function createMovieFilterCache(): MovieFilterCache;
export {};
//# sourceMappingURL=movieFilterCache.d.ts.map