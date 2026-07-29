const FILTER_DELAY = 700;

export function createMovieFilterCache() {
    const cache = {};
    const stats = {
        hits: 0,
        misses: 0,
        lastKey: "sin filtro",
        lastSource: "inicial"
    };

    return {
        async filterByGenre(movies, genre) {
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

            const filteredMovies = await new Promise(resolve => {
                setTimeout(() => {
                    resolve(
                        movies.filter(movie => {
                            return movie.genres?.some(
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

function createCacheKey(movies, genre) {
    const ids = movies.map(movie => movie.id).join("-");
    return `${genre}:${ids}`;
}
