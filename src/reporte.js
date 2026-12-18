const {crearRegistro}=require("./datos");
function costoTotal(lista){let total=0;lista.recorrer(dato=>total+=dato.costo);return total;}
function ultimaVacunacion(lista){
  let ultima=null;
  lista.recorrer(dato=>{if(dato.motivo.toLowerCase().includes("vacunación"))ultima=dato;});
  return ultima===null?null:lista.buscar(dato=>dato===ultima);
}
function mostrarHistoriales(registro){
  for(const [mascota,lista] of registro.historiales){
    console.log("\n"+mascota);
    lista.recorrer(dato=>console.log(dato));
    console.log("Atenciones:",lista.obtenerTamanio(),"| Total: $"+costoTotal(lista).toLocaleString("es-CO"));
    console.log("Última vacunación:",ultimaVacunacion(lista)?.fecha||"sin registro");
  }
}
if(require.main===module)mostrarHistoriales(crearRegistro());
module.exports={mostrarHistoriales,costoTotal,ultimaVacunacion};
