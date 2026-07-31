import type { Movie } from "../entities/movie.entity.js";

const FILTER_DELAY = 700;

interface FilterStats {
    hits: number;
    misses: number;
    lastKey: string;
    lastSource: string;
}

export interface MovieFilterCache {
    filterByGenre(movies: Movie[], genre: string): Promise<Movie[]>;
    getStats(): FilterStats & { entries: number };
}

export function createMovieFilterCache(): MovieFilterCache {
    const cache: Record<string, Movie[]> = {};
    const stats = {
        hits: 0,
        misses: 0,
        lastKey: "sin filtro",
        lastSource: "inicial"
    };

    return {
        async filterByGenre(movies: Movie[], genre: string): Promise<Movie[]> {
            if (!genre) {
                stats.lastKey = "todas";
                stats.lastSource = "sin cache";
                return movies;
            }

            const cacheKey = createCacheKey(movies, genre);

            if (cache[cacheKey]) {
                stats.hits += 1;
                stats.lastKey = genre;
                stats.lastSource = "cache privado";
                console.log(
                    `[Closure cache] HIT "${genre}": respuesta inmediata sin promesa simulada`
                );
                return cache[cacheKey];
            }

            stats.misses += 1;
            stats.lastKey = genre;
            stats.lastSource = "promesa simulada";
            console.log(
                `[Closure cache] MISS "${genre}": ejecutando promesa asincrona simulada`
            );

            const filteredMovies = await new Promise<Movie[]>(resolve => {
                setTimeout(() => {
                    resolve(
                        movies.filter(movie => {
                            return movie.genres.some(
                                item => item.toLowerCase() === genre
                            );
                        })
                    );
                }, FILTER_DELAY);
            });

            cache[cacheKey] = filteredMovies;
            return filteredMovies;
        },
        getStats() {
            return { ...stats, entries: Object.keys(cache).length };
        }
    };
}

function createCacheKey(movies: Movie[], genre: string): string {
    const ids = movies.map(movie => movie.id).join("-");
    return `${genre}:${ids}`;
}
