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
