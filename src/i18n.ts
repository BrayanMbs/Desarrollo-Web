type Language = "es" | "en";
type TranslationKey =
    | "titlePage"
    | "favorites"
    | "heroTitle"
    | "heroText"
    | "searchPlaceholder"
    | "search"
    | "all"
    | "action"
    | "adventure"
    | "animation"
    | "comedy"
    | "crime"
    | "drama"
    | "fantasy"
    | "horror"
    | "scienceFiction"
    | "romance"
    | "thriller"
    | "loading"
    | "noResults"
    | "loadError"
    | "previous"
    | "next"
    | "page"
    | "of"
    | "premiered"
    | "rating"
    | "language"
    | "genres"
    | "status"
    | "summary"
    | "noPoster"
    | "noDate"
    | "noVotes"
    | "notAvailable"
    | "noSummary"
    | "addFavorite"
    | "reviewsDown"
    | "adsDown"
    | "footerApi"
    | "footerCopy";

const translations: Record<Language, Record<TranslationKey, string>> = {
    es: {
        titlePage: "Cinepolis TVMaze",
        favorites: "Favoritos",
        heroTitle: "Series y programas de TV",
        heroText: "Explora shows populares, busca titulos y filtra por genero.",
        searchPlaceholder: "Buscar serie o programa...",
        search: "Buscar",
        all: "Todas",
        action: "Accion",
        adventure: "Aventura",
        animation: "Animacion",
        comedy: "Comedia",
        crime: "Crimen",
        drama: "Drama",
        fantasy: "Fantasia",
        horror: "Terror",
        scienceFiction: "Ciencia Ficcion",
        romance: "Romance",
        thriller: "Suspenso",
        loading: "Cargando shows...",
        noResults: "No se encontraron shows.",
        loadError: "No se pudieron cargar los shows.",
        previous: "Anterior",
        next: "Siguiente",
        page: "Pagina",
        of: "de",
        premiered: "Estreno",
        rating: "Puntuacion",
        language: "Idioma",
        genres: "Generos",
        status: "Estado",
        summary: "Sinopsis",
        noPoster: "Sin poster",
        noDate: "Sin fecha",
        noVotes: "Sin votos",
        notAvailable: "N/D",
        noSummary: "Este show no tiene sinopsis disponible.",
        addFavorite: "Agregar a favoritos",
        reviewsDown: "Resenas no disponibles. El catalogo sigue operativo.",
        adsDown: "Anuncios no disponibles. El catalogo sigue operativo.",
        footerApi: "Datos e imagenes proporcionados por TVMaze.",
        footerCopy: "(c) 2026 Cinepolis Demo. Proyecto academico."
    },
    en: {
        titlePage: "Cinepolis TVMaze",
        favorites: "Favorites",
        heroTitle: "TV shows and programs",
        heroText: "Explore popular shows, search titles, and filter by genre.",
        searchPlaceholder: "Search show or program...",
        search: "Search",
        all: "All",
        action: "Action",
        adventure: "Adventure",
        animation: "Animation",
        comedy: "Comedy",
        crime: "Crime",
        drama: "Drama",
        fantasy: "Fantasy",
        horror: "Horror",
        scienceFiction: "Science Fiction",
        romance: "Romance",
        thriller: "Thriller",
        loading: "Loading shows...",
        noResults: "No shows found.",
        loadError: "The shows could not be loaded.",
        previous: "Previous",
        next: "Next",
        page: "Page",
        of: "of",
        premiered: "Premiered",
        rating: "Rating",
        language: "Language",
        genres: "Genres",
        status: "Status",
        summary: "Summary",
        noPoster: "No poster",
        noDate: "No date",
        noVotes: "No votes",
        notAvailable: "N/A",
        noSummary: "This show has no summary available.",
        addFavorite: "Add to favorites",
        reviewsDown: "Reviews are not available. The catalog is still working.",
        adsDown: "Ads are not available. The catalog is still working.",
        footerApi: "Data and images provided by TVMaze.",
        footerCopy: "(c) 2026 Cinepolis Demo. Academic project."
    }
};

const legacyKeys: Record<string, TranslationKey> = {
    tituloPagina: "titlePage",
    favoritos: "favorites",
    heroTitulo: "heroTitle",
    heroTexto: "heroText",
    buscarPlaceholder: "searchPlaceholder",
    buscar: "search",
    todas: "all",
    accion: "action",
    aventura: "adventure",
    animacion: "animation",
    comedia: "comedy",
    crimen: "crime",
    drama: "drama",
    fantasia: "fantasy",
    terror: "horror",
    cienciaFiccion: "scienceFiction",
    romance: "romance",
    suspenso: "thriller",
    cargando: "loading",
    sinResultados: "noResults",
    errorCarga: "loadError",
    anterior: "previous",
    siguiente: "next",
    pagina: "page",
    de: "of",
    estrenada: "premiered",
    puntuacion: "rating",
    idioma: "language",
    generos: "genres",
    estado: "status",
    sinopsis: "summary",
    footerApi: "footerApi",
    footerCopy: "footerCopy"
};

let currentLanguage: Language = parseLanguage(localStorage.getItem("language"));

export function t(key: string): string {
    const normalizedKey = legacyKeys[key] || key;
    const translationKey = isTranslationKey(normalizedKey) ? normalizedKey : null;

    return translationKey
        ? translations[currentLanguage][translationKey] || translations.es[translationKey]
        : key;
}

export function setLanguage(language: string): void {
    currentLanguage = parseLanguage(language);
    localStorage.setItem("language", currentLanguage);
}

export function getLanguage(): Language {
    return currentLanguage;
}

export function applyStaticTexts(): void {
    document.documentElement.lang = currentLanguage;
    document.title = t("titlePage");

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (key) {
            element.textContent = t(key);
        }
    });

    document.querySelectorAll<HTMLInputElement>("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (key) {
            element.placeholder = t(key);
        }
    });

    const selector = document.getElementById("idioma");

    if (selector instanceof HTMLSelectElement) {
        selector.value = currentLanguage;
    }
}

function parseLanguage(language: string | null): Language {
    return language === "en" ? "en" : "es";
}

function isTranslationKey(key: string): key is TranslationKey {
    return key in translations.es;
}
