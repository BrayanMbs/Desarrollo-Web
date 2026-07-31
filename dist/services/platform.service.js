import { fetchMovies } from "./movie.service.js";
import { fetchPromotionalAds } from "./promotional-advertisement.service.js";
import { fetchUserReviews } from "./review.service.js";
export async function loadPlatformServices({ page, search }) {
    console.groupCollapsed("Orquestacion resiliente con Promise.allSettled");
    const settledResults = await Promise.allSettled([
        fetchMovies({ page, search }),
        fetchUserReviews(),
        fetchPromotionalAds()
    ]);
    const serviceNames = ["catalogo", "resenas", "anuncios"];
    const services = {
        catalogo: settledResults[0],
        resenas: settledResults[1],
        anuncios: settledResults[2]
    };
    console.table(Object.entries(services).map(([service, result]) => ({
        service,
        status: result.status,
        detail: result.status === "rejected"
            ? getErrorMessage(result.reason)
            : "OK"
    })));
    console.groupEnd();
    return services;
}
function getErrorMessage(reason) {
    return reason instanceof Error ? reason.message : String(reason);
}
//# sourceMappingURL=platform.service.js.map