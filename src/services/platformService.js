import { fetchPromotionalAds } from "./adService.js";
import { fetchMovies } from "./movieService.js";
import { fetchUserReviews } from "./reviewService.js";

export async function loadPlatformServices({ page, search }) {
    console.groupCollapsed("Orquestacion resiliente con Promise.allSettled");

    const settledResults = await Promise.allSettled([
        fetchMovies({ page, search }),
        fetchUserReviews(),
        fetchPromotionalAds()
    ]);

    const serviceNames = ["catalogo", "resenas", "anuncios"];
    const services = Object.fromEntries(
        settledResults.map((result, index) => [serviceNames[index], result])
    );

    console.table(
        Object.entries(services).map(([service, result]) => ({
            service,
            status: result.status,
            detail: result.status === "rejected"
                ? result.reason.message
                : "OK"
        }))
    );
    console.groupEnd();

    return services;
}
