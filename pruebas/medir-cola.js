const Cola=require("../src/estructuras/Cola");
const n=100000;
const turnos=Array.from({length:n},(_,i)=>({mascota:"Mascota "+i,tutor:"No informado",horaLlegada:i,motivo:"Consulta"}));
const c=new Cola(),a=[];
console.time("Cola: encolar 100000");for(const t of turnos)c.encolar(t);console.timeEnd("Cola: encolar 100000");
console.time("Cola: desencolar 100000");for(let i=0;i<n;i++)c.desencolar();console.timeEnd("Cola: desencolar 100000");
console.time("Arreglo: push 100000");for(const t of turnos)a.push(t);console.timeEnd("Arreglo: push 100000");
console.time("Arreglo: shift 100000");for(let i=0;i<n;i++)a.shift();console.timeEnd("Arreglo: shift 100000");
console.log("Ambas estructuras vacías:",c.estaVacia()&&a.length===0);
