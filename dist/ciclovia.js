// La ciclovía de los domingos y festivos: abre y cierra con el reloj de Bogotá, en las calzadas que cierra el IDRD.
// Mientras está cerrada no se descarga ni se crea nada: sólo se mira la hora. Abierta, junta cuatro piezas: por dónde va
// (cicloviaRuta.js), quién va y cómo se mueve (cicloviaFlujo.js), cómo se ve (cicloviaGente.js) y las vallas, los puestos y los
// guardianes (cicloviaCalle.js).
// Hay niños: por esas calzadas no entra ningún motor, y a nadie de la ciclovía lo alcanzan tiros, golpes ni carros.
import {estado,horaBogota} from './cicloviaHorario.js'
import {cerrarCalzadas} from './calzadaCerrada.js'
const {hypot,min}=Math
const ALCANCE=230,REVISAR=20
const motor=p=>!!p.seat&&!p.seat.avion&&!(p.seat.ride&&p.seat.tipo==='bike')
export function crearCiclovia({T,scene,camera,altura,telefono,circuitos=null,alCambiar,modo='real'}){
 let piezas=null,pidiendo=false,abierta=false,espera=0,lineas=[],firma='',flujo=null,fallas=0,ultimo=null
 async function traer(){
  if(piezas||pidiendo)return
  pidiendo=true
  try{
   const [ruta,mov,gente,calle]=await Promise.all([import('./cicloviaRuta.js'),import('./cicloviaFlujo.js'),import('./cicloviaGente.js'),import('./cicloviaCalle.js')])
   const figuras=await gente.gente({T,scene,altura,telefono})
   if(!abierta){figuras.liberar();return}
   piezas={ruta,mov,figuras,calle:calle.calle({T,scene,altura,telefono})}
   ruta.activar(modo==='siempre'?null:ultimo?.hora??null)
   cerrarCalzadas(ruta.enCiclovia,circuitos?.(ruta.enCiclovia)??null,piezas.calle.solidos)
   alCambiar?.(true)
  }catch(e){
   console.warn('Sin ciclovía',e)
   // Una descarga cortada se vuelve a intentar: a los 20 s, 40 s y luego cada minuto y medio.
   espera=min(90,20*2**fallas++)
  }finally{pidiendo=false}
 }
 function soltar(){
  if(!piezas)return
  piezas.figuras.liberar();piezas.calle.liberar()
  piezas=flujo=null;lineas=[];firma=''
  cerrarCalzadas(null)
  alCambiar?.(false)
 }
 function revisar(){
  ultimo=estado(new Date(),modo==='no'?'apagada':modo,[6.5,14])
  // Cada tramo trae su horario: la Calle 26 abre media hora antes que las demás.
  piezas?.ruta.activar(modo==='siempre'?null:ultimo.hora)
  if(ultimo.abierta===abierta)return
  abierta=ultimo.abierta
  if(!abierta)soltar()
 }
 return {
  get abierta(){return !!piezas},
  get estado(){return ultimo},
  get actores(){return flujo?.actores},
  modo(m){modo=m;revisar();espera=0},
  // Calzada cerrada: el que ya estaba adentro con motor cuando abrió puede salir, y mientras tanto no hay nadie cerca de él.
  // Un error aquí no puede parar la ciudad: se apaga la ciclovía y el juego sigue.
  actualizar(dt,p,volando=false){try{avanzar(dt,p,volando)}catch(e){console.warn('Se apagó la ciclovía',e);soltar();espera=Infinity}},
  cerrar:soltar
 }
 function avanzar(dt,p,volando){
  if((espera-=dt)<=0){espera=REVISAR;revisar();if(abierta&&!piezas)traer()}
  if(!piezas)return
  const {ruta,mov,figuras,calle}=piezas,cerca=ruta.cerca(p.x,p.z,ALCANCE),f=cerca.map?.(l=>l.id).join()??''
  if(f!==firma){
   firma=f;lineas=cerca
   if(!flujo){
    // Fuera de su horario, abierta a mano, lleva la gente de media mañana.
    const h=horaBogota();flujo=mov.flujo({lineas,semilla:7,cupo:telefono?30:140,altura,hora:h>7&&h<14?h:10.5});calle.paso=c=>flujo.paso(c);flujo.poner(calle.solidos)
   }
   else flujo.cambiar(lineas,p)
   calle.mostrar(lineas,p)
  }
  if(!lineas.length||volando){figuras.pintar([],0,camera,dt);return}
  const despejar=motor(p)&&ruta.enCiclovia(p.x,p.z)
  flujo.avanzar(dt,p,despejar)
  figuras.pintar(flujo.actores,flujo.n,camera,dt)
  calle.actualizar(dt,p)
 }
}
