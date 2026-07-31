export function mapReviewDtos(reviews) {
    return reviews.map(review => ({
        movieId: Number(review.movieId),
        author: review.author.trim(),
        role: review.role.trim(),
        rating: clampRating(review.rating),
        text: review.text.trim()
    }));
}
function clampRating(value) {
    return Math.min(5, Math.max(0, Math.round(value)));
}
//# sourceMappingURL=review.mapper.js.map