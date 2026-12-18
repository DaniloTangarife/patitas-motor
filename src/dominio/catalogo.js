const catalogo={
  nombre:"Patitas",servicios:[],subcategorias:[
    {nombre:"Consultas",servicios:[{nombre:"Consulta general",precio:60000},{nombre:"Consulta a domicilio",precio:90000}],subcategorias:[
      {nombre:"Especializada",servicios:[{nombre:"Dermatología",precio:110000},{nombre:"Cardiología",precio:130000}],subcategorias:[]}
    ]},
    {nombre:"Cirugías",servicios:[],subcategorias:[
      {nombre:"Esterilización",servicios:[{nombre:"Gata",precio:280000},{nombre:"Perra",precio:350000}],subcategorias:[]},
      {nombre:"Limpieza dental",servicios:[{nombre:"Con anestesia",precio:150000}],subcategorias:[]}
    ]},
    {nombre:"Vacunas",servicios:[{nombre:"Rabia",precio:45000},{nombre:"Triple felina",precio:85000}],subcategorias:[]}
  ]
};
function contarServicios(categoria){
  let total=categoria.servicios.length;
  for(const hija of categoria.subcategorias)total+=contarServicios(hija);
  return total;
}
function listarCatalogo(categoria,nivel=0){
  console.log(" ".repeat(nivel*2)+categoria.nombre);
  for(const servicio of categoria.servicios)
    console.log(" ".repeat((nivel+1)*2)+servicio.nombre+": $"+servicio.precio.toLocaleString("es-CO"));
  for(const hija of categoria.subcategorias)listarCatalogo(hija,nivel+1);
}
function profundidad(categoria){
  let max=0;
  for(const hija of categoria.subcategorias)max=Math.max(max,profundidad(hija));
  return 1+max;
}
function catalogoAmpliado(){
  const copia=JSON.parse(JSON.stringify(catalogo));
  copia.subcategorias[0].subcategorias[0].subcategorias.push({
    nombre:"Oftalmología",servicios:[{nombre:"Revisión ocular",precio:160000}],subcategorias:[]
  });
  return copia;
}
module.exports={catalogo,catalogoAmpliado,contarServicios,listarCatalogo,profundidad};

function buscarServicio(categoria,nombre){
  for(const servicio of categoria.servicios)if(servicio.nombre===nombre)return servicio;
  for(const hija of categoria.subcategorias){
    const r=buscarServicio(hija,nombre);if(r!==null)return r;
  }
  return null;
}
function rutaDeServicio(categoria,nombre){
  const camino=[];
  function visitar(actual){
    camino.push(actual.nombre);
    for(const servicio of actual.servicios)if(servicio.nombre===nombre)return [...camino,servicio.nombre];
    for(const hija of actual.subcategorias){const r=visitar(hija);if(r!==null)return r;}
    camino.pop();return null;
  }
  return visitar(categoria);
}
function sumarPrecios(categoria){
  let suma=0;for(const servicio of categoria.servicios)suma+=servicio.precio;
  for(const hija of categoria.subcategorias)suma+=sumarPrecios(hija);
  return suma;
}
function precioPaquete(categoria){return Math.round(sumarPrecios(categoria)*0.9);}
function serviciosEnRango(categoria,min,max){
  const resultado=[];
  function visitar(actual){
    for(const s of actual.servicios)if(s.precio>=min&&s.precio<=max)resultado.push(s);
    for(const hija of actual.subcategorias)visitar(hija);
  }
  visitar(categoria);return resultado;
}
Object.assign(module.exports,{buscarServicio,rutaDeServicio,sumarPrecios,precioPaquete,serviciosEnRango});
