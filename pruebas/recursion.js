const assert=require("node:assert/strict");
const Lista=require("../src/estructuras/ListaEnlazada");
const {crearRegistro}=require("../src/datos");
const {costoTotal}=require("../src/reporte");
for(const [mascota,lista] of crearRegistro().historiales){
  let n=0;lista.recorrer(()=>n++);
  assert.equal(lista.tamanioRecursivo(),n);
  assert.equal(lista.costoTotalRecursivo(),costoTotal(lista));
  const criterio=d=>d.costo>80000;
  assert.equal(lista.buscarRecursivo(criterio),lista.buscar(criterio));
  assert.equal(lista.buscarRecursivo(()=>false),null);
  const salida=[],log=console.log;
  try{console.log=d=>salida.push(d);lista.imprimirAlReves();}finally{console.log=log;}
  assert.deepEqual(salida,lista.aArreglo().reverse());
  console.log(mascota+": recursión coincide");
  lista.imprimirAlReves();
}
const vacia=new Lista();
assert.equal(vacia.tamanioRecursivo(),0);assert.equal(vacia.costoTotalRecursivo(),0);assert.equal(vacia.buscarRecursivo(()=>true),null);
vacia.imprimirAlReves();
const grande=new Lista();
for(let i=0;i<100000;i++)grande.agregarAlFinal({costo:1});
try{console.log("Tamaño recursivo:",grande.tamanioRecursivo(),"en esta ejecución no se desbordó la pila");}
catch(error){if(!(error instanceof RangeError))throw error;console.log(error.name+": "+error.message);}
assert.equal(grande.obtenerTamanio(),100000);
console.log("Tamaño oficial con 100000:",grande.obtenerTamanio(),"OK");
