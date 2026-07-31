import type { UserReviewEndpointDto } from "../dto/review.dto.js";
import type { UserReview } from "../entities/review.entity.js";
import { mapReviewDtos } from "../mappers/review.mapper.js";

const REVIEW_DELAY = 850;

export async function fetchUserReviews(): Promise<UserReview[]> {
    await wait(REVIEW_DELAY);

    if (shouldFail("forceReviewFailure")) {
        throw new Error("Endpoint de resenas no disponible");
    }

    const reviews: UserReviewEndpointDto[] = [
        {
            movieId: 1,
            author: "Ana",
            role: "Fan de estrenos",
            rating: 5,
            text: "Gran seleccion para maraton. La interfaz permite encontrar opciones rapido."
        },
        {
            movieId: 2,
            author: "Luis",
            role: "Critico invitado",
            rating: 4,
            text: "Buen ritmo y variedad. El catalogo se mantiene estable aunque fallen servicios secundarios."
        },
        {
            movieId: 3,
            author: "Marta",
            role: "Usuario premium",
            rating: 5,
            text: "Recomendado para descubrir series. Los filtros hacen mas facil elegir que ver."
        }
    ];

    return mapReviewDtos(reviews);
}

function shouldFail(forcedKey: string): boolean {
    return localStorage.getItem(forcedKey) === "true";
}

function wait(milliseconds: number): Promise<void> {
    return new Promise(resolve => {
        setTimeout(resolve, milliseconds);
    });
}
