import type { MovieCatalogEndpointDto } from "../dto/movieDto/movie-catalog-endpoint.dto.js";
import type { TvMazeShowDto } from "../dto/movieDto/tv-maze-show.dto.js";
import type { Movie } from "../entities/movie.entity.js";
export declare function mapMovieCatalogDto(data: MovieCatalogEndpointDto, isSearch: boolean): Movie[];
export declare function mapMovieDto(show: TvMazeShowDto): Movie;
//# sourceMappingURL=movie.mapper.d.ts.map