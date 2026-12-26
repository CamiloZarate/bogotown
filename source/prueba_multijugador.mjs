// node source/prueba_multijugador.mjs
// La sala grande del servidor (servidor/src/plaza.js): 50 jugadores, un paquete para todos, freno y memoria al despertar.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {CUPO,Mesa} from '../servidor/src/plaza.js'
let reloj=1e6
const enchufe=()=>{let dato=null;return {recibido:[],serializeAttachment(d){dato=structuredClone(d)},deserializeAttachment:()=>dato,send(t){this.recibido.push(JSON.parse(t))},
 tomar(){const r=this.recibido;this.recibido=[];return r}}}
const mesa=new Mesa(()=>reloj),todos=[]
const dice=(w,m)=>mesa.recibir(w,JSON.stringify(m),todos)
function entrar(nombre){const w=enchufe();todos.push(w);mesa.sumar(w,todos);w.id=w.recibido[0].id;dice(w,{t:'entrar',nombre});return w}
const pose=(x,z=0)=>({t:'p',d:[x,z,0,.19,1,1.4,0,0,0,0,0]})
assert.equal(CUPO,50)
const gente=[...Array(CUPO)].map((_,i)=>entrar('J'+i))
assert.equal(new Set(gente.map(w=>w.id)).size,CUPO,'Cada uno con su id')
assert.equal(gente.at(-1).recibido[0].jugadores.length,CUPO-1,'El último ve a todos los que ya estaban')

// Un segundo de todos moviéndose: diez paquetes por jugador, no 490 mensajes.
for(const w of gente)w.tomar()
for(let k=0;k<10;k++){gente.forEach((w,i)=>{reloj+=2;dice(w,pose(i*3,k))})}
const paquetes=gente[7].tomar()
assert.ok(paquetes.every(m=>m.t==='l')&&paquetes.length>=8&&paquetes.length<=11,'Un paquete por vuelta: '+paquetes.length)
assert.equal(new Set(paquetes.flatMap(m=>m.j.map(j=>j[0]))).size,CUPO-1,'Con las posiciones de todos')
assert.ok(paquetes.every(m=>m.j.every(j=>j[0]!==gente[7].id&&j.length===12)),'Sin la propia')

// Quien está lejos llega una de cada diez vueltas, y no recibe los tiros.
const lejano=gente[0];dice(lejano,pose(5000));for(const w of gente)w.tomar()
let veces=0
for(let k=0;k<30;k++){reloj+=100;dice(lejano,pose(5000+k));dice(gente[1],pose(k));veces+=gente[2].tomar().filter(m=>m.j?.some(j=>j[0]===lejano.id)).length}
assert.ok(veces>=2&&veces<=4,'De lejos, de vez en cuando: '+veces)
dice(lejano,{t:'tiro',x:1,y:1,z:1,tx:2,ty:1,tz:1});assert.ok(!gente[2].tomar().some(m=>m.t==='tiro'))
dice(gente[1],{t:'tiro',x:1,y:1,z:1,tx:2,ty:1,tz:1});assert.ok(gente[2].tomar().some(m=>m.t==='tiro'&&m.de===gente[1].id))

// Golpes sólo a quien van; la ficha, a todos; lo que no se entiende, a nadie.
for(const w of gente)w.tomar()
reloj+=1000
dice(gente[3],{t:'golpe',a:gente[4].id,daño:20})
assert.deepEqual(gente.filter(w=>w.tomar().some(m=>m.t==='golpe')),[gente[4]])
dice(gente[3],{t:'f',ve:'c/h1/ffffff/ABC 123/0',b:2});assert.ok(gente[9].tomar().some(m=>m.t==='f'&&m.b===2))
for(const malo of [{t:'hola'},{t:'p',d:[1,2]},{t:'p',d:Array(11).fill(null)},{t:'sale',de:gente[5].id},[],null])dice(gente[3],malo)
mesa.recibir(gente[3],'{{{',todos);mesa.recibir(gente[3],'"'+'x'.repeat(3000)+'"',todos)
assert.equal(gente[9].tomar().filter(m=>m.t!=='l').length,0)

// Freno: un jugador normal con ametralladora pasa entero; quien inunda no llega a los demás y sale.
let sacado=null
for(let k=0;k<300;k++){reloj+=28;assert.equal(dice(gente[6],{t:'tiro',x:1,y:1,z:1,tx:2,ty:1,tz:1}),true)}
for(const w of gente)w.tomar()
for(let k=0;k<1500&&sacado===null;k++){if(k%3===0)reloj++;if(dice(gente[5],{t:'chat',texto:'spam'})===false)sacado=k}
assert.ok(sacado>100&&sacado<800,'Se le cierra: '+sacado)
assert.ok(gente[9].tomar().filter(m=>m.t==='chat').length<200,'Casi nada alcanza a pasar')

// Al salir se avisa, y tras dormir la sala reconoce a los que siguen conectados.
todos.splice(todos.indexOf(gente[5]),1);mesa.salir(gente[5],todos)
assert.ok(gente[9].tomar().some(m=>m.t==='sale'&&m.de===gente[5].id))
const despierta=new Mesa(()=>reloj)
reloj+=1000;despierta.recibir(gente[8],JSON.stringify(pose(1)),todos)
assert.equal(gente[9].tomar().find(m=>m.t==='l').j[0][0],gente[8].id)

// El juego y el servidor están de acuerdo.
const juego=readFileSync(new URL('../dist/multijugador.js',import.meta.url),'utf8')
assert.equal(+juego.match(/CUPO=(\d+)/)[1],CUPO)
assert.ok(juego.includes("'/plaza/'")&&readFileSync(new URL('../servidor/src/index.js',import.meta.url),'utf8').includes('(sala|plaza)'))
console.log('sala de',CUPO,'· paquetes por segundo',paquetes.length,'· al que inunda se le cierra tras',sacado,'mensajes')
