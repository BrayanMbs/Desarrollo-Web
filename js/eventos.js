import {
    alternarFavorito,
    obtenerTotalFavoritos
} from "./favoritos.js";

import {
    abrirModal,
    cerrarModal
} from "./ui.js";

export function configurarEventos({
    contenedor,
    obtenerShowsActuales,
    buscarShows,
    filtrarPorGenero,
    cambiarPagina,
    actualizarIdioma
}) {
    let temporizadorBusqueda;

    contenedor.addEventListener("click", evento => {
        const tarjeta = evento.target.closest(".card");

        if (!tarjeta) return;

        const show = obtenerShowsActuales().find(
            item => String(item.id) === tarjeta.dataset.id
        );

        if (!show) return;

        if (evento.target.classList.contains("btn-favorito")) {
            alternarFavorito(show.id);

            document.getElementById("contador-favoritos").textContent =
                obtenerTotalFavoritos();

            evento.target.classList.toggle("activo");
            return;
        }

        abrirModal(show);
    });

    document
        .getElementById("cerrar-modal")
        .addEventListener("click", cerrarModal);

    document.getElementById("modal").addEventListener("click", evento => {
        if (evento.target.id === "modal") {
            cerrarModal();
        }
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") {
            cerrarModal();
        }
    });

    document.getElementById("form-busqueda").addEventListener("submit", evento => {
        evento.preventDefault();

        const texto = document.getElementById("busqueda").value.trim();
        buscarShows(texto);
        marcarCategoriaActiva("");
    });

    document.getElementById("busqueda").addEventListener("input", evento => {
        clearTimeout(temporizadorBusqueda);

        temporizadorBusqueda = setTimeout(() => {
            buscarShows(evento.target.value.trim());
            marcarCategoriaActiva("");
        }, 500);
    });

    document.querySelectorAll(".categoria").forEach(boton => {
        boton.addEventListener("click", () => {
            const genero = boton.dataset.genero;

            marcarCategoriaActiva(genero);
            filtrarPorGenero(genero);
        });
    });

    document.getElementById("pagina-anterior").addEventListener("click", () => {
        cambiarPagina(-1);
    });

    document.getElementById("pagina-siguiente").addEventListener("click", () => {
        cambiarPagina(1);
    });

    document.getElementById("idioma").addEventListener("change", evento => {
        actualizarIdioma(evento.target.value);
    });
}

function marcarCategoriaActiva(genero) {
    document.querySelectorAll(".categoria").forEach(boton => {
        boton.classList.toggle(
            "activa",
            boton.dataset.genero === genero
        );
    });
}
