export interface MovieImage {
    medium: string;
    original: string;
}
export interface MovieRating {
    average: number | null;
}
export interface Movie {
    id: number;
    name: string;
    language: string;
    genres: string[];
    status: string;
    premiered: string;
    summary: string;
    rating: MovieRating;
    image: MovieImage;
}
export interface MovieCatalog {
    results: Movie[];
    allResults: Movie[];
    page: number;
    totalPages: number;
}
//# sourceMappingURL=movie.entity.d.ts.map