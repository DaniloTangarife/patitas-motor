const assert=require("node:assert/strict");
const Lista=require("../src/ListaEnlazada");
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
