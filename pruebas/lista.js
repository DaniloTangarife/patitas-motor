const assert=require("node:assert/strict");
const Lista=require("../src/estructuras/ListaEnlazada");
function verificar(lista,esperado){
  assert.deepEqual(lista.aArreglo(),esperado);
  assert.equal(lista.obtenerTamanio(),esperado.length);
  assert.equal(lista.estaVacia(),esperado.length===0);
  if(esperado.length===0){assert.equal(lista.cabeza,null);assert.equal(lista.cola,null);}
  else{
    assert.equal(lista.cabeza.dato,esperado[0]);assert.equal(lista.cola.dato,esperado.at(-1));
    assert.equal(lista.cola.siguiente,null);
    if(esperado.length===1) assert.equal(lista.cabeza,lista.cola);
  }
}
const fin=new Lista(), inicio=new Lista();
fin.agregarAlFinal("A");verificar(fin,["A"]);
fin.agregarAlFinal("B");verificar(fin,["A","B"]);
fin.agregarAlFinal("C");verificar(fin,["A","B","C"]);
inicio.agregarAlInicio("A");verificar(inicio,["A"]);
inicio.agregarAlInicio("B");verificar(inicio,["B","A"]);
inicio.agregarAlInicio("C");verificar(inicio,["C","B","A"]);
console.log("Seis casos de inserción: OK");

const l=new Lista();
assert.equal(l.eliminar(()=>true),null);verificar(l,[]);
l.agregarAlFinal("A");assert.equal(l.eliminar(x=>x==="A"),"A");verificar(l,[]);
for(const x of ["A","B","C"])l.agregarAlFinal(x);
assert.equal(l.eliminar(x=>x==="A"),"A");verificar(l,["B","C"]);
assert.equal(l.eliminar(x=>x==="C"),"C");verificar(l,["B"]);
assert.equal(l.eliminar(x=>x==="X"),null);verificar(l,["B"]);
assert.equal(l.insertarDespuesDe(x=>x==="B","C"),true);verificar(l,["B","C"]);
assert.equal(l.insertarDespuesDe(x=>x==="B","D"),true);verificar(l,["B","D","C"]);
assert.equal(l.eliminar(x=>x==="D"),"D");verificar(l,["B","C"]);
assert.equal(l.buscar(x=>x==="C"),"C");assert.equal(l.buscar(()=>false),null);
assert.equal(l.insertarDespuesDe(()=>false,"X"),false);verificar(l,["B","C"]);
console.log("Casos borde, búsqueda e inserción intermedia: OK");
