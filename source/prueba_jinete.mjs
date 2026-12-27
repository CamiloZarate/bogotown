// Quien se monta en bicicleta o moto sigue siendo la misma persona: manos en los puños, pies en los pedales o estribos y
// cadera en el sillín, sin que se vea además el piloto simple de rides.js.
import assert from 'node:assert/strict'
import {readFile,writeFile,unlink} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {protagonista} from '../dist/protagonista.js'
import {sentar} from '../dist/jinete.js'
import {prepararAutos} from '../dist/autosReales.js'
const dist=new URL('../dist/',import.meta.url),{PI,hypot,cos,sin}=Math
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(){}})})}
globalThis.fetch=async url=>new Response(await readFile(new URL(url,dist)))
await prepararAutos()
const texto=(await readFile(new URL('rides.js',dist),'utf8'))
 .replace("import {T,scene} from './render.js'","import * as T from './three.module.min.js';export const scene=new T.Scene()")
 .replace("import {ubicarAuto} from './cars.js'","const ubicarAuto=(q,x,z,a)=>{q.x=x;q.z=z;q.a=a;q.obj.position.set(x,0,z);q.obj.rotation.set(0,-a,0,'YXZ')}")
 .replace(/from '\.\/([\w.]+)'/g,(_,n)=>`from '${new URL(n,dist).href}'`)
const ruta=join(tmpdir(),'jinete-'+process.pid+'.mjs')
await writeFile(ruta,texto)
const {createRides,pose,scene}=await import(pathToFileURL(ruta).href).finally(()=>unlink(ruta))
const flota=createRides(),clones=new Map()
const q0=flota[0],av=protagonista(T,scene,{persona:'hombre20'})
const simple=q=>q.obj.userData.rider.visible
// Mientras la persona carga, va el piloto simple.
q0.tomado=true;pose(q0);sentar(q0,av.montar(.1,q0,3))
assert.ok(simple(q0),'sin persona se ve el piloto simple')
await av.listo
const m=av.medidas,P=n=>av.raiz.getObjectByName(n).getWorldPosition(new T.Vector3())
av.actualizar(.016,{x:0,y:0,z:0,a:0});scene.updateMatrixWorld(true)
const reposo=(()=>{const s=av.raiz.getObjectByProperty('isSkinnedMesh',true).skeleton,i=s.bones.findIndex(b=>b.name==='Head');return new T.Vector3().setFromMatrixPosition(s.boneInverses[i].clone().invert()).y})(),ALTO=reposo/1.6
const agarre=hypot(m.puño.nudillo,m.puño.palma)
let peorMano=0,peorPie=0
for(const q of flota){
 if(clones.has(q.obj.userData.montura.clave))continue
 clones.set(q.obj.userData.montura.clave,1)
 const b=q.obj.userData.montura,enMundo=(x,y,z)=>q.obj.localToWorld(new T.Vector3(x,y,z))
 q.tomado=true
 for(let k=0;k<9;k++){
  Object.assign(q,{x:20,z:-8,a:.7,px:null,pz:null});q.obj.userData.wheels[0].rotation.x=-k*1.7
  pose(q);sentar(q,av.montar(k?.1:9,q,6));scene.updateMatrixWorld(true)
  assert.ok(av.raiz.visible&&!simple(q),q.modelo+': la persona y no el piloto simple')
  // El puño cerrado rodea el manubrio.
  for(const [n,p] of [['Hand_L',b.punoIzq],['Hand_R',b.punoDer]]){
   const d=P(n).distanceTo(enMundo(...p));peorMano=Math.max(peorMano,Math.abs(d-agarre))
   assert.ok(Math.abs(d-agarre)<.015,`${q.modelo}: ${n} a ${d.toFixed(3)} m del puño (${agarre.toFixed(3)})`)
  }
  const cadera=q.obj.worldToLocal(P('UpperLeg_L').add(P('UpperLeg_R')).multiplyScalar(.5))
  assert.ok(Math.abs(cadera.x)<.03&&cadera.y-b.sillin[1]>.02&&cadera.y-b.sillin[1]<.13&&Math.abs(cadera.z-b.sillin[2])<.09,q.modelo+': cadera en el sillín '+cadera.toArray().map(x=>x.toFixed(3)))
  // La bola del pie, unos 12 cm delante del tobillo, sobre el pedal o el estribo.
  const a=q.obj.userData.wheels[0].rotation.x*-.48
  for(const [s,n] of [[1,'R'],[-1,'L']]){
   const p=b.moto?enMundo(s*b.pieX,...b.pies):enMundo(s<0?-(b.pedalIzq??b.pedalX):b.pedalX,b.biela[0]+s*b.largoBiela*cos(a)+b.altoPedal,b.biela[1]-s*b.largoBiela*sin(a))
   const pie=av.raiz.getObjectByName('Foot_'+n),alto=ALTO
   const bola=new T.Vector3(0,-m.tobillo,.118*alto).applyQuaternion(pie.getWorldQuaternion(new T.Quaternion())).add(P('Foot_'+n)),d=bola.distanceTo(p)
   peorPie=Math.max(peorPie,d);assert.ok(d<.025,`${q.modelo}: pie ${n} a ${d.toFixed(3)} m de su apoyo`)
  }
  av.raiz.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
 }
 // Detenido baja el pie izquierdo y la montura se ladea una sola vez.
 pose(q);const z=q.obj.rotation.z;for(let i=0;i<30;i++)av.montar(.1,q,0)
 assert.ok(q.obj.rotation.z>z+.05&&q.obj.rotation.z<z+.2,q.modelo+': ladeo al detenerse')
 scene.updateMatrixWorld(true);const pie=av.raiz.getObjectByName('Foot_L'),suela=new T.Vector3(0,-m.tobillo,.118*ALTO).applyQuaternion(pie.getWorldQuaternion(new T.Quaternion())).add(P('Foot_L')).y-q.obj.position.y
 assert.ok(Math.abs(suela)<.035,q.modelo+': pie en el piso '+suela.toFixed(3))
 // Desde el capó no estorba.
 q.ocultaCapo=true;av.montar(.1,q,0);assert.ok(!av.raiz.visible);q.ocultaCapo=false
 q.tomado=false;pose(q);assert.ok(!simple(q)&&!q.obj.rotation.z,q.modelo+': estacionada, sola y derecha')
 sentar(q,false)
}
// Al bajar, la misma postura de siempre: igual a la de quien nunca se montó.
const otro=protagonista(T,scene,{persona:'hombre20'});await otro.listo
otro.actualizar(.016,{x:0,y:0,z:0,a:0})
const bajo={x:3,y:0,z:4,a:.4,velocidad:0}
for(let i=0;i<240;i++){av.actualizar(.05,bajo);otro.actualizar(.05,bajo)}
scene.updateMatrixWorld(true)
for(const n of ['Neck','LowerLeg_L','Foot_R','Hand_L','LowerArm_R']){
 const d=P(n).distanceTo(otro.raiz.getObjectByName(n).getWorldPosition(new T.Vector3()))
 assert.ok(d<.02,n+' tras bajar: '+d)
}
assert.ok(av.raiz.getObjectByName('Contacto').visible)
const q=flota[1];q.tomado=true;pose(q);let t=performance.now()
for(let i=0;i<4000;i++){q.obj.userData.wheels[0].rotation.x-=.05;av.montar(.016,q,5)}
console.log({monturas:clones.size,peorMano:+peorMano.toFixed(4),peorPie:+peorPie.toFixed(4),msPorCuadro:+((performance.now()-t)/4000).toFixed(4)})
