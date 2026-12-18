const assert=require("node:assert/strict");
const {simularIntegrado}=require("../src/simulacion");
const {crearRegistro}=require("../src/datos");
const inicial=crearRegistro();
const {registro,atenciones,recepcion}=simularIntegrado();
let nuevas=0;
for(const fila of atenciones){
  const lista=registro.obtenerHistorial(fila.mascota);
  const antes=inicial.obtenerHistorial(fila.mascota)?.obtenerTamanio()??0;
  assert.equal(lista.obtenerTamanio(),antes+1);
  assert.equal(lista.cola.dato.motivo,fila.motivo);nuevas+=lista.obtenerTamanio()-antes;
}
assert.equal(nuevas,7);
assert.equal(registro.obtenerHistorial("Toby").buscar(x=>x.motivo==="Intoxicación"),null);
assert.equal(recepcion.llamarSiguiente(),null);
console.log("Siete registros correctos; corrección y sala vacía: OK");
