const BASE_URL = "https://api.tvmaze.com";
const TIEMPO_MINIMO_CARGA = 500;
const LIMITE_LOCAL = 24;

export async function obtenerShows({
    pagina = 1,
    busqueda = "",
    genero = ""
} = {}) {
    const endpoint = busqueda.trim()
        ? `${BASE_URL}/search/shows?q=${encodeURIComponent(busqueda.trim())}`
        : `${BASE_URL}/shows?page=${pagina - 1}`;

    const [respuesta] = await Promise.all([
        fetch(endpoint),
        esperar(TIEMPO_MINIMO_CARGA)
    ]);

    if (!respuesta.ok) {
        throw new Error("No se pudo consultar TVMaze");
    }

    const datos = await respuesta.json();
    const shows = normalizarShows(datos, Boolean(busqueda.trim()));
    const filtrados = filtrarPorGenero(shows, genero);

    return {
        results: filtrados.slice(0, LIMITE_LOCAL),
        page: pagina,
        total_pages: busqueda.trim() ? 1 : pagina + 1
    };
}

function normalizarShows(datos, esBusqueda) {
    if (esBusqueda) {
        return datos.map(resultado => resultado.show);
    }

    return datos;
}

function filtrarPorGenero(shows, genero) {
    if (!genero) {
        return shows;
    }

    return shows.filter(show => {
        return show.genres?.some(item => item.toLowerCase() === genero);
    });
}

function esperar(milisegundos) {
    return new Promise(resolve => {
        setTimeout(resolve, milisegundos);
    });
}
