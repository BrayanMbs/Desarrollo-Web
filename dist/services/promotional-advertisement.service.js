import { mapPromotionalAdvertisementEndpointResponses } from "../mappers/promotional-advertisement.mapper.js";
const AD_DELAY = 650;
export async function fetchPromotionalAds() {
    await wait(AD_DELAY);
    if (shouldFail("forceAdFailure")) {
        throw new Error("Endpoint de anuncios no disponible");
    }
    const advertisements = [
        {
            title: "2x1 de viernes",
            text: "Promo academica para maraton nocturna con tus estrenos favoritos.",
            tag: "Promo limitada",
            cta: "Ver cartelera",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80"
        },
        {
            title: "Especial accion",
            text: "Una seleccion intensa para fans de persecuciones, heroes y adrenalina.",
            tag: "Recomendado",
            cta: "Explorar accion",
            image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=80"
        }
    ];
    return mapPromotionalAdvertisementEndpointResponses(advertisements);
}
function shouldFail(forcedKey) {
    return localStorage.getItem(forcedKey) === "true";
}
function wait(milliseconds) {
    return new Promise(resolve => {
        setTimeout(resolve, milliseconds);
    });
}
//# sourceMappingURL=promotional-advertisement.service.js.map