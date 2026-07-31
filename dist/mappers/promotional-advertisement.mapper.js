export function mapPromotionalAdvertisementEndpointResponses(advertisements) {
    return advertisements.map(advertisement => ({
        title: advertisement.title.trim(),
        text: advertisement.text.trim(),
        tag: advertisement.tag.trim(),
        cta: advertisement.cta.trim(),
        image: advertisement.image.trim()
    }));
}
//# sourceMappingURL=promotional-advertisement.mapper.js.map