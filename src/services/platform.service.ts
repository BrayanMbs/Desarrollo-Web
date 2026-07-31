import { fetchMovies } from "./movie.service.js";
import { fetchPromotionalAds } from "./promotional-advertisement.service.js";
import { fetchUserReviews } from "./review.service.js";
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

type PlatformServiceName = keyof PlatformServicesResult;

export async function loadPlatformServices({
    page,
    search
}: LoadPlatformServicesParams): Promise<PlatformServicesResult> {
    console.groupCollapsed("Orquestacion resiliente con Promise.allSettled");

    const settledResults = await Promise.allSettled([
        fetchMovies({ page, search }),
        fetchUserReviews(),
        fetchPromotionalAds()
    ]) as [
        PromiseSettledResult<MovieCatalog>,
        PromiseSettledResult<UserReview[]>,
        PromiseSettledResult<PromotionalAd[]>
    ];

    const serviceNames: PlatformServiceName[] = ["catalogo", "resenas", "anuncios"];
    const services: PlatformServicesResult = {
        catalogo: settledResults[0],
        resenas: settledResults[1],
        anuncios: settledResults[2]
    };

    console.table(
        Object.entries(services).map(([service, result]) => ({
            service,
            status: result.status,
            detail: result.status === "rejected"
                ? getErrorMessage(result.reason)
                : "OK"
        }))
    );
    console.groupEnd();

    return services;
}

function getErrorMessage(reason: unknown): string {
    return reason instanceof Error ? reason.message : String(reason);
}
