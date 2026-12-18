const Cola=require("../estructuras/Cola");
class Recepcion{
  constructor(){this.urgencias=new Cola();this.generales=new Cola();}
  registrarLlegada(turno){
    if(turno.tipo==="Urgencia")this.urgencias.encolar(turno);
    else if(turno.tipo==="General")this.generales.encolar(turno);
    else throw new Error("Tipo inválido");
  }
  llamarSiguiente(){return this.urgencias.estaVacia()?this.generales.desencolar():this.urgencias.desencolar();}
  estaVacia(){return this.urgencias.estaVacia()&&this.generales.estaVacia();}
}
module.exports=Recepcion;
