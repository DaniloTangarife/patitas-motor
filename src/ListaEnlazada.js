const Nodo = require("./Nodo");
class ListaEnlazada {
  constructor(){this.cabeza=null;this.cola=null;this.tamanio=0;}
  agregarAlFinal(dato){
    const nuevo=new Nodo(dato);
    if(this.estaVacia()) this.cabeza=nuevo;
    else this.cola.siguiente=nuevo;
    this.cola=nuevo;this.tamanio++;
  }
  agregarAlInicio(dato){
    const nuevo=new Nodo(dato);
    nuevo.siguiente=this.cabeza;this.cabeza=nuevo;
    if(this.estaVacia()) this.cola=nuevo;
    this.tamanio++;
  }
  recorrer(callback){
    let actual=this.cabeza;
    while(actual!==null){callback(actual.dato);actual=actual.siguiente;}
  }
  aArreglo(){const datos=[];this.recorrer(dato=>datos.push(dato));return datos;}
  estaVacia(){return this.tamanio===0;}
  obtenerTamanio(){return this.tamanio;}
buscar(condicion){
    let actual=this.cabeza;
    while(actual!==null){if(condicion(actual.dato))return actual.dato;actual=actual.siguiente;}
    return null;
  }
  insertarDespuesDe(condicion,dato){
    let actual=this.cabeza;
    while(actual!==null){
      if(condicion(actual.dato)){
        const nuevo=new Nodo(dato);
        nuevo.siguiente=actual.siguiente;actual.siguiente=nuevo;
        if(actual===this.cola)this.cola=nuevo;
        this.tamanio++;return true;
      }
      actual=actual.siguiente;
    }
    return false;
  }
  eliminar(condicion){
    let anterior=null,actual=this.cabeza;
    while(actual!==null){
      if(condicion(actual.dato)){
        if(anterior===null)this.cabeza=actual.siguiente;
        else anterior.siguiente=actual.siguiente;
        if(actual===this.cola)this.cola=anterior;
        this.tamanio--;actual.siguiente=null;
        return actual.dato;
      }
      anterior=actual;actual=actual.siguiente;
    }
    return null;
  }
tamanioRecursivo(){
    function contar(nodo){return nodo===null?0:1+contar(nodo.siguiente);}
    return contar(this.cabeza);
  }
  costoTotalRecursivo(){
    function sumar(nodo){return nodo===null?0:nodo.dato.costo+sumar(nodo.siguiente);}
    return sumar(this.cabeza);
  }
  buscarRecursivo(condicion){
    function buscar(nodo){
      if(nodo===null)return null;
      if(condicion(nodo.dato))return nodo.dato;
      return buscar(nodo.siguiente);
    }
    return buscar(this.cabeza);
  }
  imprimirAlReves(){
    function imprimir(nodo){
      if(nodo===null)return;
      imprimir(nodo.siguiente);console.log(nodo.dato);
    }
    imprimir(this.cabeza);
  }
}
module.exports = ListaEnlazada;
