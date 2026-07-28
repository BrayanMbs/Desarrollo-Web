const textos = {
    es: {
        tituloPagina: "Cinepolis TVMaze",
        favoritos: "Favoritos",
        heroTitulo: "Series y programas de TV",
        heroTexto: "Explora shows populares, busca titulos y filtra por genero.",
        buscarPlaceholder: "Buscar serie o programa...",
        buscar: "Buscar",
        todas: "Todas",
        accion: "Accion",
        aventura: "Aventura",
        animacion: "Animacion",
        comedia: "Comedia",
        crimen: "Crimen",
        drama: "Drama",
        fantasia: "Fantasia",
        terror: "Terror",
        cienciaFiccion: "Ciencia Ficcion",
        romance: "Romance",
        suspenso: "Suspenso",
        cargando: "Cargando shows...",
        sinResultados: "No se encontraron shows.",
        errorCarga: "No se pudieron cargar los shows.",
        anterior: "Anterior",
        siguiente: "Siguiente",
        pagina: "Pagina",
        de: "de",
        estrenada: "Estreno",
        puntuacion: "Puntuacion",
        idioma: "Idioma",
        generos: "Generos",
        estado: "Estado",
        sinopsis: "Sinopsis",
        sinPoster: "Sin poster",
        sinFecha: "Sin fecha",
        sinVotos: "Sin votos",
        noDisponible: "N/D",
        sinSinopsis: "Este show no tiene sinopsis disponible.",
        agregarFavorito: "Agregar a favoritos",
        footerApi: "Datos e imagenes proporcionados por TVMaze.",
        footerCopy: "\u00a9 2026 Cinepolis Demo. Proyecto academico."
    },
    en: {
        tituloPagina: "Cinepolis TVMaze",
        favoritos: "Favorites",
        heroTitulo: "TV shows and programs",
        heroTexto: "Explore popular shows, search titles, and filter by genre.",
        buscarPlaceholder: "Search show or program...",
        buscar: "Search",
        todas: "All",
        accion: "Action",
        aventura: "Adventure",
        animacion: "Animation",
        comedia: "Comedy",
        crimen: "Crime",
        drama: "Drama",
        fantasia: "Fantasy",
        terror: "Horror",
        cienciaFiccion: "Science Fiction",
        romance: "Romance",
        suspenso: "Thriller",
        cargando: "Loading shows...",
        sinResultados: "No shows found.",
        errorCarga: "The shows could not be loaded.",
        anterior: "Previous",
        siguiente: "Next",
        pagina: "Page",
        de: "of",
        estrenada: "Premiered",
        puntuacion: "Rating",
        idioma: "Language",
        generos: "Genres",
        estado: "Status",
        sinopsis: "Summary",
        sinPoster: "No poster",
        sinFecha: "No date",
        sinVotos: "No votes",
        noDisponible: "N/A",
        sinSinopsis: "This show has no summary available.",
        agregarFavorito: "Add to favorites",
        footerApi: "Data and images provided by TVMaze.",
        footerCopy: "\u00a9 2026 Cinepolis Demo. Academic project."
    }
};

let idiomaActual = localStorage.getItem("idioma") || "es";

export function t(clave) {
    return textos[idiomaActual][clave] || textos.es[clave] || clave;
}

export function obtenerIdioma() {
    return idiomaActual;
}

export function cambiarIdioma(idioma) {
    idiomaActual = textos[idioma] ? idioma : "es";
    localStorage.setItem("idioma", idiomaActual);
}

export function aplicarTextosEstaticos() {
    document.documentElement.lang = idiomaActual;
    document.title = t("tituloPagina");

    document.querySelectorAll("[data-i18n]").forEach(elemento => {
        elemento.textContent = t(elemento.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(elemento => {
        elemento.placeholder = t(elemento.dataset.i18nPlaceholder);
    });

    document.querySelectorAll("[data-i18n-label]").forEach(elemento => {
        elemento.setAttribute("aria-label", t(elemento.dataset.i18nLabel));
    });

    const selector = document.getElementById("idioma");

    if (selector) {
        selector.value = idiomaActual;
    }
}
