# Bitácora de Patitas
## MiniReto 1: nodos
Diseño anterior al código:
~~~text
cabeza → [Vacunación | •] → [Control | •] → [Dental | null]
~~~
El recorrido empieza en cabeza y avanza por siguiente hasta null. Si cabeza.siguiente = null, solo se alcanza la vacunación. Los otros nodos siguen existiendo mientras se conserven referencias a ellos, pero son inalcanzables desde cabeza. La suma completa esperada es 275000; el recorrido cuesta O(n) tiempo, O(1) espacio auxiliar.

Evidencia de ejecución de `pruebas/nodos.js` (Node v24.22.2):

```text
{
  fecha: '02/02',
  motivo: 'Vacunación anual',
  veterinario: 'Dra. Ríos',
  costo: 85000
}
{
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000
}
{
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000
}
Costo total: $275.000
Enlace perdido: solo se alcanza 1 nodo. OK
```

## MiniReto 2: inserción y recorrido
Diagramas previos (H = cabeza, T = cola).
~~~text
Vacía al final: H=T=null → H=T=[A]→null
Vacía al inicio: H=T=null → H=T=[A]→null
Una al final: H=T=[A] → H=[A]→[B]=T→null
Una al inicio: H=T=[A] → H=[B]→[A]=T→null
Varias al final: H=[A]→[B]=T → H=[A]→[B]→[C]=T→null
Varias al inicio: H=[A]→[B]=T → H=[C]→[A]→[B]=T→null
~~~
Inserciones O(1): se actualizan referencias y tamaño sin ciclos. estaVacia y obtenerTamanio O(1). recorrer O(n) tiempo y O(1) auxiliar; aArreglo O(n) tiempo y espacio por la salida.

Evidencia de ejecución de `pruebas/lista.js` (Node v24.22.2):

```text
Seis casos de inserción: OK
```

## MiniReto 3: corrección de enlaces
Diagramas previos:
~~~text
Cabeza: H→A→B→C=T → H→B→C=T
Intermedio: H→A→B→C=T → A.siguiente=C → H→A→C=T
Cola: H→A→B→C=T → B.siguiente=null; T=B
Único: H=T=A → H=T=null
Insertar tras B: A→B→C → A→B→X→C (X.siguiente=C antes de cambiar B)
~~~
Buscar, insertar tras condición y eliminar cuestan O(n) en el peor caso, O(1) espacio. Eliminar cabeza es O(1) si coincide. La cola no tiene referencia al anterior, así que eliminarla requiere recorrer. Si no hay coincidencia no se cambia nada.

Evidencia de ejecución de `pruebas/lista.js` (Node v24.22.2):

```text
Seis casos de inserción: OK
Casos borde, búsqueda e inserción intermedia: OK
```

## MiniReto 4: registro clínico y comparación
| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1), cola | O(1) amortizado, push |
| Agregar al inicio | O(1) | O(n), unshift |
| Acceder a la atención k | O(n) | O(1) |
| Buscar por condición | O(n) | O(n) |
| Eliminar primera | O(1) | O(n), shift |
Se recorre el historial para localizar la última vacunación y buscar devuelve esa referencia sin índices. Registro por Map permite localizar la lista en tiempo esperado O(1). Total esperado Lola 275000, Toby 265000, Mía 280000.

Evidencia de ejecución de `pruebas/registro.js` (Node v24.22.2):

```text
Registro y totales: OK
```

## MiniReto 5: cola
~~~text
Lola: frente=final→Lola→null
Toby: frente→Lola→Toby←final
Mía: frente→Lola→Toby→Mía←final
Desencolar: sale Lola; frente→Toby→Mía←final
~~~
FIFO: encolar/desencolar/verFrente/estaVacia/tamanio O(1) con nodos. En arreglo push O(1) amortizado, shift O(n) por desplazamientos, leer primero/length O(1). Procesar n entradas es O(n) para cola enlazada y O(n²) en el modelo de desplazamiento de arreglos. El benchmark mide encolado y desencolado por separado.

Evidencia de ejecución de `pruebas/cola.js` (Node v24.22.2):

```text
FIFO y casos borde: OK
```

Evidencia de ejecución de `pruebas/medir-cola.js` (Node v24.22.2):

```text
Cola: encolar 100000: 10.146ms
Cola: desencolar 100000: 1.491ms
Arreglo: push 100000: 2.218ms
Arreglo: shift 100000: 635.848ms
Ambas estructuras vacías: true
```

## MiniReto 6: urgencias primero
Cálculo manual previo: un consultorio, 20 minutos; se registran primero todas las llegadas hasta la hora de liberación. La consulta en curso no se interrumpe.
| Mascota | Tipo | Llegada | Inicio | Espera (min) |
|---|---|---|---|---:|
| Toby | General | 08:00 | 08:00 | 0 |
| Luna | Urgencia | 08:10 | 08:20 | 10 |
| Kira | Urgencia | 08:25 | 08:40 | 15 |
| Rocky | Urgencia | 09:00 | 09:00 | 0 |
| Max | General | 08:05 | 09:20 | 75 |
| Simón | General | 08:20 | 09:40 | 80 |
| Nala | General | 08:40 | 10:00 | 80 |
Promedios: urgencias 25/3 = 8,33; generales 235/4 = 58,75 minutos.
Traza de colas antes de llamar (U/G): 08:00 []/[Toby]; 08:20 [Luna]/[Max,Simón]; 08:40 [Kira]/[Max,Simón,Nala]; 09:00 [Rocky]/[Max,Simón,Nala]; 09:20 []/[Max,Simón,Nala]; 09:40 []/[Simón,Nala]; 10:00 []/[Nala]. Después de llamar se elimina el frente de la cola elegida. Recepción O(1) por operación; simulación O(n) con llegadas ya ordenadas, O(n) memoria incluidos reporte y colas.

Evidencia de ejecución de `pruebas/recepcion.js` (Node v24.22.2):

```text
┌─────────┬─────────┬────────────┬─────────┬─────────┬────────┐
│ (index) │ Mascota │ Tipo       │ Llegada │ Inicio  │ Espera │
├─────────┼─────────┼────────────┼─────────┼─────────┼────────┤
│ 0       │ 'Toby'  │ 'General'  │ '08:00' │ '08:00' │ 0      │
│ 1       │ 'Luna'  │ 'Urgencia' │ '08:10' │ '08:20' │ 10     │
│ 2       │ 'Kira'  │ 'Urgencia' │ '08:25' │ '08:40' │ 15     │
│ 3       │ 'Rocky' │ 'Urgencia' │ '09:00' │ '09:00' │ 0      │
│ 4       │ 'Max'   │ 'General'  │ '08:05' │ '09:20' │ 75     │
│ 5       │ 'Simón' │ 'General'  │ '08:20' │ '09:40' │ 80     │
│ 6       │ 'Nala'  │ 'General'  │ '08:40' │ '10:00' │ 80     │
└─────────┴─────────┴────────────┴─────────┴─────────┴────────┘
Urgencia: 8.33 min
General: 58.75 min
Prioridad, FIFO y cálculo manual: OK
```

## MiniReto 7: deshacer y rehacer
Pila enlazada: tope → último dato → anteriores; apilar/desapilar/verTope/tamanio/estaVacia O(1) sin redimensionar arreglos. El Editor guarda la referencia del dato eliminado y su predecesor para restaurar exactamente su posición, incluso al inicio. Dos pilas: D (deshacer), R (rehacer); listas de abajo a arriba.
| Paso | Historial | D | R |
|---|---|---|---|
| agregar A | A | +A | — |
| agregar B | A B | +A +B | — |
| eliminar A | B | +A +B -A | — |
| deshacer | A B | +A +B | -A |
| deshacer | A | +A | -A +B |
| rehacer | A B | +A +B | -A |
| agregar C | A B C | +A +B +C | — |
| rehacer | A B C | +A +B +C | — |
Una acción nueva efectiva reemplaza R por una pila vacía en O(1). Las acciones de Editor que requieren localizar una atención o recuperar su posición son O(n), aunque las pilas son O(1).

Evidencia de ejecución de `pruebas/editor.js` (Node v24.22.2):

```text
[ 'A' ] D: 1 R: 0
[ 'A', 'B' ] D: 2 R: 0
[ 'B' ] D: 3 R: 0
[ 'A', 'B' ] D: 2 R: 1
[ 'A' ] D: 1 R: 2
[ 'A', 'B' ] D: 2 R: 1
[ 'A', 'B', 'C' ] D: 3 R: 0
[ 'A', 'B', 'C' ] D: 3 R: 0
Pila y editor, incluido orden restaurado: OK
```

## MiniReto 8: integración
El error simulado fue asignar la consulta de Luna al historial de Toby. Deshacer retira exactamente el objeto recién agregado; luego la acción nueva la registra en Luna e invalida rehacer. Las atenciones se registran al terminar el turno. Fecha, tutor, veterinario y costo no están especificados completamente para esa mañana: se usa etiqueta Sábado con hora de fin, No informado y costo 0 marcado costoInformado:false, no se supone una tarifa ni se modifica la facturación histórica.
| Estructura | Principio | Uso | Operaciones |
|---|---|---|---|
| Nodo/ListaEnlazada | Secuencial | Historial | inicio/final O(1), búsqueda/eliminación por condición O(n), recorrido O(n) |
| Cola | FIFO | Turnos | encolar/desencolar/frente/tamaño O(1) |
| Pila | LIFO | Historial de acciones | apilar/desapilar/tope/tamaño O(1) |
| Map | clave-valor | Historial por mascota | get/set O(1) esperado |
| Recepcion | Prioridad + FIFO | dos colas | registrar/llamar O(1) |
| Editor | LIFO y lista | correcciones | agregar O(1) esperado, eliminar/undo/redo O(n) peor caso |

Evidencia de ejecución de `pruebas/integracion.js` (Node v24.22.2):

```text
Siete registros correctos; corrección y sala vacía: OK
```

## MiniReto 9: catálogo jerárquico
Diseño previo:
| Función | Base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | hoja: longitud de servicios | visitar cada subcategoría | sumar |
| listarCatalogo | hoja: imprimir servicios, no hay más llamadas | hijo, nivel+1 | imprimir con sangría |
| profundidad | hoja: 1 nivel | profundidad de cada hijo | 1 + máximo |
Traza contarServicios(Cirugías): entra con 0; llama Esterilización (2, sin hijos, retorna 2); llama Limpieza dental (1, sin hijos, retorna 1); Cirugías retorna 0+2+1=3. Conteo original 9; profundidad 3 contando raíz. Nueva rama Oftalmología (servicio de ejemplo valor 160000 COP, no dado por la consigna) eleva conteo a 10 y profundidad a 4 sin cambiar funciones.

Evidencia de ejecución de `pruebas/catalogo.js` (Node v24.22.2):

```text
Patitas
  Consultas
    Consulta general: $60.000
    Consulta a domicilio: $90.000
    Especializada
      Dermatología: $110.000
      Cardiología: $130.000
  Cirugías
    Esterilización
      Gata: $280.000
      Perra: $350.000
    Limpieza dental
      Con anestesia: $150.000
  Vacunas
    Rabia: $45.000
    Triple felina: $85.000
Patitas
  Consultas
    Consulta general: $60.000
    Consulta a domicilio: $90.000
    Especializada
      Dermatología: $110.000
      Cardiología: $130.000
      Oftalmología
        Revisión ocular: $160.000
  Cirugías
    Esterilización
      Gata: $280.000
      Perra: $350.000
    Limpieza dental
      Con anestesia: $150.000
  Vacunas
    Rabia: $45.000
    Triple felina: $85.000
Conteo, listado, profundidad original y ampliada: OK
```

## MiniReto 10: búsquedas y paquetes
| Función | Base | Reducción | Combinación |
|---|---|---|---|
| buscarServicio | servicio local encontrado, o hoja sin coincidencias null | buscar hija | retornar primer resultado no nulo |
| rutaDeServicio | encontrado local: ruta de categoría + servicio; hoja sin coincidencia null | descender agregando categoría | propagar primera ruta |
| sumarPrecios | hoja: suma local | sumar hijos | agregar subtotales |
| precioPaquete | usa sumarPrecios | descuento fuera de la recursión | total × 0,9 una sola vez |
| serviciosEnRango | hoja: filtrar servicios locales | visitar hija | agregar coincidencias a acumulador |
Trazas: buscarServicio(Patitas,"Gata") explora Consultas y Especializada (null), luego Cirugías → Esterilización → Gata (280000), retorna sin visitar Limpieza dental ni Vacunas. rutaDeServicio sigue el mismo camino, añade Patitas → Cirugías → Esterilización → Gata. sumarPrecios(Cirugías): Esterilización 630000, Limpieza dental 150000, retorna 780000. precioPaquete aplica 10% y retorna 702000. Error del descuento reiterado: 630000×0,9 + 150000×0,9 = 702000; descontar de nuevo en Cirugías daría 631800, incorrecto. serviciosEnRango: Consultas aporta 90000, Especializada 110000 y 130000; Cirugías aporta 150000; Vacunas 85000; cinco coincidencias. Categoría vacía retorna 0, null o [] según función.

Evidencia de ejecución de `pruebas/catalogo.js` (Node v24.22.2):

```text
Patitas
  Consultas
    Consulta general: $60.000
    Consulta a domicilio: $90.000
    Especializada
      Dermatología: $110.000
      Cardiología: $130.000
  Cirugías
    Esterilización
      Gata: $280.000
      Perra: $350.000
    Limpieza dental
      Con anestesia: $150.000
  Vacunas
    Rabia: $45.000
    Triple felina: $85.000
Patitas
  Consultas
    Consulta general: $60.000
    Consulta a domicilio: $90.000
    Especializada
      Dermatología: $110.000
      Cardiología: $130.000
      Oftalmología
        Revisión ocular: $160.000
  Cirugías
    Esterilización
      Gata: $280.000
      Perra: $350.000
    Limpieza dental
      Con anestesia: $150.000
  Vacunas
    Rabia: $45.000
    Triple felina: $85.000
Conteo, listado, profundidad original y ampliada: OK
Rutas, búsqueda, paquete $702000 y cinco servicios en rango: OK
```

## MiniReto 11: recursión en listas
| Método | Caso base | Reducción | Combinación |
|---|---|---|---|
| tamanioRecursivo | null → 0 | siguiente | 1 + resultado |
| costoTotalRecursivo | null → 0 | siguiente | costo + resultado |
| buscarRecursivo | null → null; coincide → dato | siguiente | retornar resultado |
| imprimirAlReves | null → retornar | siguiente antes de imprimir | imprimir al regresar |
Trazas Lola: tamaño A→B→C→null(0), C=1, B=2, A=3. Costo A85000→B40000→C150000→null(0), retorna 150000,190000,275000. Buscar control A no, B sí, retorna B y detiene. Reverso A→B→C→null; al desapilar imprime C, B, A sin arreglo ni pila explícita.
| Operación | Iterativa tiempo/espacio | Recursiva tiempo/espacio |
|---|---|---|
| tamaño por recorrido | O(n)/O(1); contador oficial O(1)/O(1) | O(n)/O(n) |
| total | O(n)/O(1) | O(n)/O(n) |
| búsqueda | O(n)/O(1) peor caso | O(n)/O(n) peor caso |
| reverso | O(n)/O(n) con referencias auxiliares sin modificar lista | O(n)/O(n) pila implícita |
Decisión: tamaño almacenado O(1), total y búsqueda iterativos para listas grandes. ImprimirAlReves se conserva como demostración recursiva para listas pequeñas; en producción usaría versión iterativa con almacenamiento explícito o lista doblemente enlazada. La profundidad de llamadas depende de Node y su configuración, no existe un límite universal.

Evidencia de ejecución de `pruebas/recursion.js` (Node v24.22.2):

```text
Lola: recursión coincide
{
  fecha: '20/05',
  motivo: 'Limpieza dental',
  veterinario: 'Dra. Ríos',
  costo: 150000
}
{
  fecha: '15/03',
  motivo: 'Control de peso',
  veterinario: 'Dr. Gómez',
  costo: 40000
}
{
  fecha: '02/02',
  motivo: 'Vacunación anual',
  veterinario: 'Dra. Ríos',
  costo: 85000
}
Toby: recursión coincide
{
  fecha: '05/04',
  motivo: 'Vacunación anual',
  veterinario: 'Dra. Ríos',
  costo: 85000
}
{
  fecha: '12/01',
  motivo: 'Radiografía de pata',
  veterinario: 'Dr. Gómez',
  costo: 120000
}
{
  fecha: '10/01',
  motivo: 'Consulta por cojera',
  veterinario: 'Dr. Gómez',
  costo: 60000
}
Mía: recursión coincide
{
  fecha: '25/02',
  motivo: 'Control posquirúrgico',
  veterinario: 'Dra. Ríos',
  costo: 0
}
{
  fecha: '18/02',
  motivo: 'Esterilización',
  veterinario: 'Dra. Ríos',
  costo: 280000
}
RangeError: Maximum call stack size exceeded
Tamaño oficial con 100000: 100000 OK
```

## MiniReto 12: lanzamiento y decisiones
| Reto | Construcción y razón |
|---|---|
| 1 | Nodo permite referencias dinámicas |
| 2 | Lista con cabeza y cola permite inserción constante |
| 3 | Corrección de enlaces con anterior/actual |
| 4 | Map identifica historiales y lista conserva secuencia |
| 5 | Cola enlazada FIFO sin desplazar elementos |
| 6 | Dos colas respetan prioridad y orden |
| 7 | Dos pilas LIFO guardan acciones reversibles |
| 8 | Integramos recepción, registro y corrección |
| 9 | Recursión recorre jerarquía arbitraria |
| 10 | Retorno temprano, rutas y suma con descuento único |
| 11 | Recursión en lista: claridad vs. memoria de pila |
| 12 | Demo, pruebas integrales y módulos reorganizados |
La elección de estructuras responde al tipo de recorrido y a la complejidad, no a usar una estructura por moda. La tabla completa de complejidades está en README.

Evidencia de ejecución de `pruebas/todo.js` (Node v24.22.2):

```text
OK - nodos
OK - lista
OK - registro
OK - cola
OK - recepcion
OK - editor
OK - integracion
OK - catalogo
OK - recursion
Suites: 9 Fallas: 0
```
