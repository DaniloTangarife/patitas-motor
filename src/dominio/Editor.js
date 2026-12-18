const Pila=require("../estructuras/Pila");
class Editor{
  constructor(registro){this.registro=registro;this.pilaDeshacer=new Pila();this.pilaRehacer=new Pila();}
  guardar(accion){this.pilaDeshacer.apilar(accion);this.pilaRehacer=new Pila();}
  agregar(mascota,atencion){
    const dato={...atencion};const nuevo=this.registro.obtenerHistorial(mascota)===null;
    this.registro.registrarAtencion(mascota,dato);
    this.guardar({tipo:"agregar",mascota,dato,nuevo});return dato;
  }
  eliminar(mascota,condicion){
    const lista=this.registro.obtenerHistorial(mascota);
    if(!lista)return null;
    let actual=lista.cabeza,anterior=null;
    while(actual!==null&&!condicion(actual.dato)){anterior=actual;actual=actual.siguiente;}
    if(actual===null)return null;
    const dato=actual.dato,previo=anterior?.dato??null;
    lista.eliminar(x=>x===dato);
    this.guardar({tipo:"eliminar",mascota,dato,previo});
    return dato;
  }
  aplicar(accion){
    if(accion.tipo==="agregar")this.registro.registrarAtencion(accion.mascota,accion.dato);
    else this.registro.obtenerHistorial(accion.mascota).eliminar(x=>x===accion.dato);
  }
  revertir(accion){
    const lista=this.registro.obtenerHistorial(accion.mascota);
    if(accion.tipo==="agregar"){
      lista.eliminar(x=>x===accion.dato);
      if(accion.nuevo&&lista.estaVacia())this.registro.historiales.delete(accion.mascota);
    }else if(accion.previo===null)lista.agregarAlInicio(accion.dato);
    else if(!lista.insertarDespuesDe(x=>x===accion.previo,accion.dato))throw new Error("Predecesor no encontrado");
  }
  deshacer(){const a=this.pilaDeshacer.desapilar();if(a===null)return null;this.revertir(a);this.pilaRehacer.apilar(a);return a;}
  rehacer(){const a=this.pilaRehacer.desapilar();if(a===null)return null;this.aplicar(a);this.pilaDeshacer.apilar(a);return a;}
}
module.exports=Editor;
