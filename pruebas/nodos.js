const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo");
const a = new Nodo({fecha:"02/02", motivo:"Vacunación anual", veterinario:"Dra. Ríos", costo:85000});
const b = new Nodo({fecha:"15/03", motivo:"Control de peso", veterinario:"Dr. Gómez", costo:40000});
const c = new Nodo({fecha:"20/05", motivo:"Limpieza dental", veterinario:"Dra. Ríos", costo:150000});
a.siguiente=b; b.siguiente=c;
const cabeza=a;
let actual=cabeza;
while(actual!==null){console.log(actual.dato);actual=actual.siguiente;}
let total=0; actual=cabeza;
while(actual!==null){total+=actual.dato.costo;actual=actual.siguiente;}
console.log("Costo total: $"+total.toLocaleString("es-CO"));
assert.equal(total,275000);
a.siguiente=null;
let cantidad=0; actual=cabeza;
while(actual!==null){cantidad++;actual=actual.siguiente;}
assert.equal(cantidad,1);
console.log("Enlace perdido: solo se alcanza",cantidad,"nodo. OK");
