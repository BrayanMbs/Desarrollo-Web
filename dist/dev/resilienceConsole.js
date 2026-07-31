const FLAGS = {
    ads: "forceAdFailure",
    reviews: "forceReviewFailure"
};
export function exposeResilienceControls({ reload }) {
    window.cineResilience = {
        failAds() {
            localStorage.setItem(FLAGS.ads, "true");
            console.warn("Anuncios forzados a fallar. Recargando plataforma...");
            reload();
        },
        failReviews() {
            localStorage.setItem(FLAGS.reviews, "true");
            console.warn("Resenas forzadas a fallar. Recargando plataforma...");
            reload();
        },
        failSecondaryServices() {
            localStorage.setItem(FLAGS.ads, "true");
            localStorage.setItem(FLAGS.reviews, "true");
            console.warn("Anuncios y resenas forzados a fallar. Recargando plataforma...");
            reload();
        },
        recover() {
            localStorage.removeItem(FLAGS.ads);
            localStorage.removeItem(FLAGS.reviews);
            console.info("Fallos forzados removidos. Recargando plataforma...");
            reload();
        },
        status() {
            return {
                forceAdFailure: localStorage.getItem(FLAGS.ads) === "true",
                forceReviewFailure: localStorage.getItem(FLAGS.reviews) === "true"
            };
        }
    };
    console.info("Controles de prueba: cineResilience.failAds(), failReviews(), failSecondaryServices(), recover(), status()");
}
//# sourceMappingURL=resilienceConsole.js.map