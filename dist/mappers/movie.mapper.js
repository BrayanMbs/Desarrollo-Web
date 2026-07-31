const POSTER_FALLBACK = "https://static.tvmaze.com/images/no-img/no-img-portrait-text.png";
export function mapMovieCatalogDto(data, isSearch) {
    const shows = isSearch
        ? data.map(result => result.show)
        : data;
    return shows.map(mapMovieDto);
}
export function mapMovieDto(show) {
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
function sanitizeText(value) {
    return value?.trim() || "";
}
function sanitizeUrl(value) {
    return value?.trim() || "";
}
function stripHtml(value) {
    const withoutTags = value?.replace(/<[^>]*>/g, " ") ?? "";
    return withoutTags.replace(/\s+/g, " ").trim();
}
//# sourceMappingURL=movie.mapper.js.map