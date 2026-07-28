let favoritos = [];

export function alternarFavorito(id) {

    const posicion =
        favoritos.indexOf(id);


    if (posicion === -1) {

        favoritos.push(id);

        return true;

    }

    favoritos.splice(
        posicion,
        1
    );

    return false;

}

export function obtenerTotalFavoritos() {

    return favoritos.length;

}

export function esFavorito(id) {

    return favoritos.includes(id);

}