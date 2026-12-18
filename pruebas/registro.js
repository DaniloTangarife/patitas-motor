const assert=require("node:assert/strict");
const {crearRegistro}=require("../src/datos");
const {costoTotal,ultimaVacunacion}=require("../src/reporte");
const r=crearRegistro();
for(const [mascota,total,n] of [["Lola",275000,3],["Toby",265000,3],["Mía",280000,2]]){
  const l=r.obtenerHistorial(mascota);assert.equal(costoTotal(l),total);assert.equal(l.obtenerTamanio(),n);
}
assert.equal(ultimaVacunacion(r.obtenerHistorial("Toby")).fecha,"05/04");
assert.equal(ultimaVacunacion(r.obtenerHistorial("Mía")),null);
assert.equal(r.obtenerHistorial("X"),null);
console.log("Registro y totales: OK");
