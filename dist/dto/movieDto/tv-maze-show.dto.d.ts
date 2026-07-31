import type { TvMazeImageDto } from "./tv-maze-image.dto.js";
import type { TvMazeRatingDto } from "./tv-maze-rating.dto.js";
export interface TvMazeShowDto {
    id: number;
    name?: string | null;
    language?: string | null;
    genres?: string[] | null;
    status?: string | null;
    premiered?: string | null;
    summary?: string | null;
    rating?: TvMazeRatingDto | null;
    image?: TvMazeImageDto | null;
}
//# sourceMappingURL=tv-maze-show.dto.d.ts.map