const {spawnSync}=require("node:child_process");
const path=require("node:path");
const archivos=["nodos","lista","registro","cola","recepcion","editor","integracion","catalogo","recursion"];
let fallas=0;
for(const archivo of archivos){
  const r=spawnSync(process.execPath,[path.join(__dirname,archivo+".js")],{encoding:"utf8"});
  if(r.status===0)console.log("OK - "+archivo);
  else{fallas++;console.log("FALLA - "+archivo);console.error(r.stderr||r.stdout||r.error);}
}
console.log("Suites:",archivos.length,"Fallas:",fallas);
if(fallas)process.exitCode=1;
