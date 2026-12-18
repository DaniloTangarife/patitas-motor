const Recepcion=require("./dominio/Recepcion");
const llegadas=[
  ["Toby",480,"General","Control de vacunas"],
  ["Max",485,"General","Revisión de piel"],
  ["Luna",490,"Urgencia","Intoxicación"],
  ["Simón",500,"General","Corte de uñas"],
  ["Kira",505,"Urgencia","Herida en pata"],
  ["Nala",520,"General","Desparasitación"],
  ["Rocky",540,"Urgencia","Dificultad para respirar"]
].map(([mascota,horaLlegada,tipo,motivo])=>({mascota,horaLlegada,tipo,motivo,tutor:"No informado"}));
function simular(turnos=llegadas,alTerminar=()=>{}){
  const recepcion=new Recepcion(),atenciones=[];
  let i=0,reloj=turnos[0]?.horaLlegada??480;
  while(i<turnos.length||!recepcion.estaVacia()){
    while(i<turnos.length&&turnos[i].horaLlegada<=reloj)recepcion.registrarLlegada(turnos[i++]);
    if(recepcion.estaVacia()){reloj=turnos[i].horaLlegada;continue;}
    const turno=recepcion.llamarSiguiente();
    const fila={...turno,inicio:reloj,fin:reloj+20,espera:reloj-turno.horaLlegada};
    atenciones.push(fila);reloj=fila.fin;alTerminar(fila);
  }
  return {atenciones,recepcion};
}
function hora(min){return String(Math.floor(min/60)).padStart(2,"0")+":"+String(min%60).padStart(2,"0");}
function mostrarAtenciones(atenciones){
  console.table(atenciones.map(x=>({Mascota:x.mascota,Tipo:x.tipo,Llegada:hora(x.horaLlegada),Inicio:hora(x.inicio),Espera:x.espera})));
  const promedios={};
  for(const tipo of ["Urgencia","General"]){
    let suma=0,n=0;
    for(const x of atenciones)if(x.tipo===tipo){suma+=x.espera;n++;}
    promedios[tipo]=n?suma/n:0;console.log(tipo+": "+promedios[tipo].toFixed(2)+" min");
  }
  return promedios;
}

const {crearRegistro}=require("./datos");
const Editor=require("./dominio/Editor");
const {mostrarHistoriales}=require("./reporte");
function simularIntegrado(){
  const registro=crearRegistro(), editor=new Editor(registro);let correccion=null;
  const {atenciones,recepcion}=simular(llegadas,fila=>{
    // La consigna no da tarifas ni veterinarios de los turnos del sábado.
    const dato={fecha:"Sábado "+hora(fila.fin),motivo:fila.motivo,veterinario:"No informado",costo:0,costoInformado:false};
    if(fila.mascota==="Luna"){
      editor.agregar("Toby",dato);
      editor.deshacer();
      correccion="Atención de Luna registrada en Toby por error; deshecha y registrada en Luna.";
    }
    editor.agregar(fila.mascota,dato);
  });
  return {atenciones,recepcion,registro,editor,correccion};
}
function mostrarSimulacion(){
  const resultado=simularIntegrado();
  mostrarAtenciones(resultado.atenciones);
  console.log(resultado.correccion);
  if(resultado.recepcion.llamarSiguiente()===null)console.log("Sala vacía: no hay turnos pendientes.");
  console.log("Historiales actualizados (costos de la simulación no informados):");
  mostrarHistoriales(resultado.registro);
}
if(require.main===module)mostrarSimulacion();
module.exports={llegadas,simular,mostrarAtenciones,hora,simularIntegrado,mostrarSimulacion};
