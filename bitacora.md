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
