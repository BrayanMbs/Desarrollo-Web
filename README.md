# Plataforma Cinematografica Asincrona Resiliente

Aplicacion academica de catalogo cinematografico construida con ECMAScript Modules.
Consume un catalogo real de TVMaze y simula dos servicios secundarios: resenas de
usuarios y anuncios promocionales.

## Arquitectura

- `src/main.js`: controlador principal de estado, eventos, busqueda, paginacion y filtros.
- `src/services/platformService.js`: orquestacion concurrente con `Promise.allSettled`.
- `src/services/movieService.js`: consumo del catalogo principal.
- `src/services/reviewService.js`: endpoint ficticio de resenas con fallos aleatorios.
- `src/services/adService.js`: endpoint ficticio de anuncios con fallos aleatorios.
- `src/cache/movieFilterCache.js`: cache privado en memoria mediante clausuras.
- `src/ui/render.js`: renderizado de tarjetas, modal, avisos y diagnostico.
- `src/dev/resilienceConsole.js`: comandos para forzar fallos desde DevTools.

## Ejecutar

```bash
npm start
```

Abrir:

```text
http://localhost:5500
```

## Pruebas para la rubrica

### 1. Promise.allSettled

Abrir DevTools y ejecutar:

```js
cineResilience.failSecondaryServices()
```

Resultado esperado:

- El panel muestra `catalogo: OK`.
- `resenas` y `anuncios` aparecen como fallo controlado.
- Las peliculas siguen renderizadas.
- En consola aparece la tabla del `Promise.allSettled`.

Para recuperar:

```js
cineResilience.recover()
```

### 2. Cache por clausuras

1. Hacer clic en el filtro `Accion`.
2. Esperar el primer filtrado.
3. Hacer clic en otro filtro.
4. Volver a hacer clic en `Accion`.

Resultado esperado:

- La primera vez se registra `MISS` en consola.
- La segunda vez se registra `HIT`.
- El panel muestra incremento de `hits`.
- El resultado vuelve inmediato porque lee el cache privado.

### 3. Estados de carrera

Escribir rapidamente varios textos en el buscador.

Resultado esperado:

- Solo la solicitud mas reciente actualiza la UI.
- Si llega una solicitud vieja, se ignora y se registra en consola como obsoleta.

## Guion sugerido para screencast

1. Presentar la app en `http://localhost:5500` y mostrar que carga peliculas.
2. Abrir la estructura `src/` y explicar que todo esta separado en modulos ESM.
3. Mostrar `platformService.js` y senalar el uso de `Promise.allSettled`.
4. En DevTools ejecutar `cineResilience.failSecondaryServices()`.
5. Explicar que fallaron servicios secundarios, pero el catalogo principal sigue operativo.
6. Mostrar `movieFilterCache.js` y explicar que `cache` vive encerrado en una clausura.
7. Probar `Accion`, cambiar a otro filtro y volver a `Accion` para demostrar el `HIT`.
8. Cerrar con el panel de diagnostico: servicios, request actual y estadisticas del cache.
