import type { PromotionalAdvertisementEndpointResponseDto } from "../dto/promotional-advertisement-endpoint-response.dto.js";
import type { PromotionalAd } from "../entities/promotional-advertisement.entity.js";

export function mapPromotionalAdvertisementEndpointResponses(
    advertisements: PromotionalAdvertisementEndpointResponseDto[]
): PromotionalAd[] {
    return advertisements.map(advertisement => ({
        title: advertisement.title.trim(),
        text: advertisement.text.trim(),
        tag: advertisement.tag.trim(),
        cta: advertisement.cta.trim(),
        image: advertisement.image.trim()
    }));
}
