# Patitas — Motor veterinario v1.0
Proyecto individual RIWI, Algoritmia 2, Semana 2. Motor Node.js de historiales clínicos, sala de espera con prioridad, acciones reversibles y catálogo recursivo. No requiere paquetes externos.
## Ejecutar
Desde la raíz, con Node.js instalado:
~~~bash
node demo.js
node pruebas/todo.js
node src/reporte.js
node src/simulacion.js
node pruebas/medir-cola.js
~~~
La demostración integra cinco secciones: catálogo, mañana de atención, corrección y rehacer, historiales finales, búsqueda y paquete.
## Estructura
- src/estructuras/: Nodo, ListaEnlazada, Cola, Pila.
- src/dominio/: RegistroClinico, Recepcion, Editor, catalogo.
- src/datos.js: datos originales proporcionados por la consigna.
- src/reporte.js y src/simulacion.js: reportes e integración.
- pruebas/: pruebas automatizadas, benchmark y prueba de recursión.
- demo.js: demostración integral.
- bitacora.md: diagramas previos, trazas, análisis, resultados.
## Versiones
- v0.1: lista enlazada, casos borde y registro de tres mascotas.
- v0.2: cola, urgencias, editor con dos pilas y simulación.
- v1.0: catálogo y lista recursivos, pruebas e integración.
## Complejidades
n = nodos/turnos, c = categorías, s = servicios, h = altura, r = coincidencias.
| Estructura | Operación | Tiempo | Espacio auxiliar |
|---|---|---|---|
| Nodo | construir | O(1) | O(1) |
| Lista | agregar inicio/final, tamaño, vacía | O(1) | O(1) |
| Lista | buscar, insertar después y eliminar por condición | O(n) peor caso | O(1) |
| Lista | recorrer / costo total | O(n) | O(1) |
| Lista | aArreglo | O(n) | O(n) salida |
| Lista | tamaño, costo, búsqueda recursivos, imprimir inverso | O(n) peor caso | O(n) |
| Cola | encolar, desencolar, verFrente, vacía, tamaño | O(1) | O(1) por operación |
| Pila | apilar, desapilar, verTope, vacía, tamaño | O(1) | O(1) por operación |
| RegistroClinico (Map) | obtener/registrar | O(1) esperado | O(1) por registro |
| Recepcion | registrar/llamar | O(1) | O(1) |
| Editor | agregar | O(1) esperado | O(1) por acción |
| Editor | eliminar, deshacer, rehacer | O(n) peor caso | O(1) por acción |
| Catálogo | contar, profundidad | O(c) | O(h) |
| Catálogo | listar | O(c+s) sin contar longitud de salida/sangría | O(h) |
| Catálogo | buscar/ruta/paquete | O(c+s) peor caso | O(h) |
| Catálogo | rango | O(c+s) | O(h+r) |
| Simulación | procesar llegadas ordenadas | O(n) sin corrección, O(n+m) con deshacer que recorre m atenciones | O(n) |
Las estructuras enlazadas almacenan O(n) nodos; cada acción requiere memoria en las pilas. La recursión se conserva para demostrar la técnica y no se usa para tamaño oficial de listas grandes. La simulación usa una política de prioridad académica, no un sistema médico real. Los costos y profesionales no especificados se marcan sin información, no se inventan importes.
