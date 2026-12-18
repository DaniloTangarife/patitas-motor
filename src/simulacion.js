const Recepcion=require("./Recepcion");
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
if(require.main===module)mostrarAtenciones(simular().atenciones);
module.exports={llegadas,simular,mostrarAtenciones,hora};
