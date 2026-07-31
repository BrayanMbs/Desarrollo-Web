import type { PromotionalAd } from "../entities/promotional-advertisement.entity.js";
import type { Movie } from "../entities/movie.entity.js";
import type { UserReview } from "../entities/review.entity.js";
export declare function showLoading(container: HTMLElement): void;
export declare function showError(container: HTMLElement, message?: string): void;
export declare function clearSecondaryPanels(): void;
export declare function renderInfrastructureWarning(message: string): void;
export declare function renderAds(ads?: PromotionalAd[]): void;
export declare function renderReviews(reviews?: UserReview[]): void;
export declare function renderMovies(movies: Movie[], container: HTMLElement): void;
export declare function updatePagination(page: number, totalPages: number): void;
export declare function toggleFavorite(id: number): boolean;
export declare function openMovieModal(movie: Movie): void;
export declare function closeMovieModal(): void;
//# sourceMappingURL=render.d.ts.map