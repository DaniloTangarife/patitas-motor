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
