import type { PromotionalAd } from "../entities/promotional-advertisement.entity.js";
import type { MovieCatalog } from "../entities/movie.entity.js";
import type { UserReview } from "../entities/review.entity.js";
interface LoadPlatformServicesParams {
    page: number;
    search: string;
}
export interface PlatformServicesResult {
    catalogo: PromiseSettledResult<MovieCatalog>;
    resenas: PromiseSettledResult<UserReview[]>;
    anuncios: PromiseSettledResult<PromotionalAd[]>;
}
export declare function loadPlatformServices({ page, search }: LoadPlatformServicesParams): Promise<PlatformServicesResult>;
export {};
//# sourceMappingURL=platform.service.d.ts.map