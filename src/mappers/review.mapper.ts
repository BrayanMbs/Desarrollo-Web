import type { UserReviewEndpointDto } from "../dto/review.dto.js";
import type { UserReview } from "../entities/review.entity.js";

export function mapReviewDtos(reviews: UserReviewEndpointDto[]): UserReview[] {
    return reviews.map(review => ({
        movieId: Number(review.movieId),
        author: review.author.trim(),
        role: review.role.trim(),
        rating: clampRating(review.rating),
        text: review.text.trim()
    }));
}

function clampRating(value: number): number {
    return Math.min(5, Math.max(0, Math.round(value)));
}
