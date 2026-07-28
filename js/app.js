import {
    obtenerShows
} from "./api.js";

import {
    actualizarPaginacion,
    mostrarCarga,
    mostrarError,
    renderizarShows
} from "./ui.js";

import {
    configurarEventos
} from "./eventos.js";

import {
    aplicarTextosEstaticos,
    cambiarIdioma
} from "./i18n.js";

const contenedor = document.getElementById("shows");

const estado = {
    shows: [],
    pagina: 1,
    totalPaginas: 1,
    busqueda: "",
    genero: ""
};

async function cargarShows() {
    try {
        mostrarCarga(contenedor);

        const datos = await obtenerShows({
            pagina: estado.pagina,
            busqueda: estado.busqueda,
            genero: estado.genero
        });

        estado.shows = datos.results || [];
        estado.pagina = datos.page || 1;
        estado.totalPaginas = datos.total_pages || 1;

        renderizarShows(estado.shows, contenedor);
        actualizarPaginacion(estado.pagina, estado.totalPaginas);
    } catch (error) {
        console.error("Error:", error);
        mostrarError(contenedor, error.message);
        actualizarPaginacion(1, 1);
    }
}

function buscarShows(texto) {
    estado.busqueda = texto;
    estado.pagina = 1;
    cargarShows();
}

function filtrarPorGenero(genero) {
    estado.genero = genero;
    estado.busqueda = "";
    estado.pagina = 1;
    document.getElementById("busqueda").value = "";
    cargarShows();
}

function cambiarPagina(direccion) {
    const nuevaPagina = estado.pagina + direccion;

    if (nuevaPagina < 1 || nuevaPagina > estado.totalPaginas) {
        return;
    }

    estado.pagina = nuevaPagina;
    cargarShows();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function actualizarIdioma(idioma) {
    cambiarIdioma(idioma);
    aplicarTextosEstaticos();
    renderizarShows(estado.shows, contenedor);
    actualizarPaginacion(estado.pagina, estado.totalPaginas);
}

aplicarTextosEstaticos();

configurarEventos({
    contenedor,
    obtenerShowsActuales: () => estado.shows,
    buscarShows,
    filtrarPorGenero,
    cambiarPagina,
    actualizarIdioma
});

cargarShows();
