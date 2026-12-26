// Calzadas cerradas a los motores (ciclovia.js). Con todo abierto `dentro` es null y preguntar cuesta una comparación.
// dentro(x,z): la calzada cerrada, sin contar los cruces por donde sí pasan carros. rutas: circuitos del núcleo suspendidos.
// solidos: vallas y puestos cerca del jugador, {x,z,r} o {x,z,X,Z,r}.
export const cierre={dentro:null,rutas:null,solidos:null,revision:0}
export function cerrarCalzadas(dentro,rutas=null,solidos=null){cierre.dentro=dentro;cierre.rutas=rutas;cierre.solidos=solidos;cierre.revision++}
export function tocaSolido(x,z,r){
 for(const s of cierre.solidos){
  const dx=x-s.x,dz=z-s.z,R=s.r+r
  if(s.X===undefined){if(dx*dx+dz*dz<R*R)return true;continue}
  const u=s.X-s.x,v=s.Z-s.z,t=Math.max(0,Math.min(1,(dx*u+dz*v)/(u*u+v*v||1)))
  if((dx-t*u)**2+(dz-t*v)**2<R*R)return true
 }
 return false
}
