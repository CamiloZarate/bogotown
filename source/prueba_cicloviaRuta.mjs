// node source/prueba_cicloviaRuta.mjs
import assert from 'node:assert/strict'
import {tramos,lineas,punto,cerca,enCiclovia,activar} from '../dist/cicloviaRuta.js'
import {casar,celda,celdasDe,crearRed} from './ciclovia/red.mjs'
import {agregados} from './ciclovia/guias.mjs'
import {readFileSync} from 'node:fs'
const {hypot,abs,cos,sin,min,max,round}=Math
const oficial=JSON.parse(readFileSync(new URL('ciclovia/ruta.geojson',import.meta.url))).features

// Los 16 tramos, con identificadores únicos y arreglos parejos.
assert.equal(tramos.length,16)
assert.equal(new Set(lineas.map(l=>l.id)).size,lineas.length)
for(const l of lineas){
 const n=l.s.length
 assert.ok(n>2&&l.p.length===2*n&&l.anchos.length===n&&l.desnivel.length===n&&l.sentidos===2,l.id)
 assert.ok([l.p,l.s,l.anchos,l.desnivel].every(a=>a.every(Number.isFinite)),l.id)
 for(let k=1;k<n;k++)assert.ok(l.s[k]>l.s[k-1],l.id+' s '+k)
 assert.ok(l.anchos.every(a=>a>1.5)&&l.ancho>1.5,l.id)
}

// Longitud contra lo oficial, por tramo y en total: 141,6 km.
const xz=([lon,lat])=>{const n=(lat-4.6771797)*110585,e=(lon+74.0526848)*110954;return [-.4579*n+.889*e,-.889*n-.4579*e]}
const largo=l=>l.slice(1).reduce((s,p,k)=>s+hypot(p[0]-l[k][0],p[1]-l[k][1]),0)
let total=0,juego=0
tramos.forEach((t,k)=>{const o=oficial[k].geometry.coordinates.reduce((s,l)=>s+largo(l.map(xz)),0)+Object.entries(agregados).reduce((s,[c,l])=>s+(c.startsWith(t.id)?largo(l):0),0),j=t.lineas.reduce((s,l)=>s+l.largo,0);total+=o;juego+=j;assert.ok(abs(j-o)<o*.015+60,`${t.id}: ${round(j)} m contra ${round(o)}`)})
assert.ok(abs(juego/total-1)<.005)

// La línea, y su ancho útil a cada lado, sobre las calzadas de dist/ciudad.
const ejes=lineas.map(l=>Array.from({length:l.s.length},(_,k)=>[l.p[2*k],l.p[2*k+1]]))
const red=crearRed(celdasDe(ejes)),q={},reporte=[]
// La Séptima del centro es peatonal en el juego: no tiene calzada que comprobar.
const peatonal=l=>l.id==='TRM08c'
const dentro=(x,z)=>red.cerca(x,z,9).some(c=>c.d<=c.e.w+.06)
for(const t of tramos){
 let n=0,eje=0,lados=0
 for(const l of t.lineas)if(!peatonal(l))for(let s=1;s<l.largo;s+=4){
  punto(l,s,q);n++
  const a=q.ancho-.1,c=cos(q.a),v=sin(q.a),e=dentro(q.x,q.z)
  if(e)eje++
  if(e&&dentro(q.x+c*a,q.z+v*a)&&dentro(q.x-c*a,q.z-v*a))lados++
 }
 reporte.push([t.id,(100*eje/n).toFixed(1),(100*lados/n).toFixed(1)])
}
console.log(reporte.map(r=>r.join(' ')).join('\n'))
// El 16 deja la ciclorruta de la Alameda El Porvenir unos metros, por el pasto, para tomar el puente del canal.
for(const [id,e,w] of reporte)assert.ok(e>=(id==='TRM16'?98.5:99)&&w>=97,`${id}: ${e} % del eje y ${w} % del ancho en calzada`)

// Cruces en orden, dentro de la línea y sobre ella.
for(const l of lineas)l.cruces.forEach((c,k)=>{
 assert.ok(!k||c.s>l.cruces[k-1].s,l.id);assert.ok(c.s>-1&&c.s<l.largo+1&&c.ancho>3&&c.nombre)
 punto(l,c.s,q);assert.ok(hypot(q.x-c.x,q.z-c.z)<.2)
})

// enCiclovia: eje y borde sí, por fuera no; cruce principal no y bocacalle cerrada sí.
let fuera=0
for(const l of lineas)for(let s=5;s<l.largo;s+=37){
 punto(l,s,q)
 if(l.cruces.some(c=>c.principal&&abs(c.s-s)<c.ancho*.5+6)||l.pasa.some((v,k)=>!(k&1)&&s>v-6&&s<l.pasa[k+1]+6))continue
 // Otra línea abierta puede cruzar ésta con su propio paso principal.
 if(!enCiclovia(q.x,q.z)){fuera++;assert.ok(lineas.some(m=>m!==l&&m.cruces.some(c=>c.principal&&hypot(c.x-q.x,c.z-q.z)<c.ancho+8))||l.cruces.some(c=>c.principal&&hypot(c.x-q.x,c.z-q.z)<c.ancho+8),`${l.id} ${round(s)}`)}
}
for(const l of lineas)for(const c of l.cruces)if(c.principal)assert.equal(enCiclovia(c.x,c.z),false,l.id+' '+c.nombre)
assert.equal(enCiclovia(0,0),false);assert.equal(enCiclovia(1e6,-1e6),false)
const septima=lineas.find(l=>l.id==='TRM03a');punto(septima,700,q)
const lado=(d)=>enCiclovia(q.x+cos(q.a)*d,q.z+sin(q.a)*d)
assert.ok(lado(0)&&lado(q.ancho)&&lado(-q.ancho)&&!lado(q.ancho+1)&&!lado(-q.ancho-1))

// cerca: el mismo arreglo mientras no cambie, y activar deja sólo la Calle 26 antes de las siete.
const A=cerca(q.x,q.z,200),B=cerca(q.x+3,q.z,200)
assert.ok(A===B&&A.includes(septima))
activar(6.75);assert.ok(!enCiclovia(q.x,q.z)&&!cerca(q.x,q.z,200).length)
const c26=lineas.find(l=>l.id==='TRM10a');punto(c26,800,q);assert.ok(enCiclovia(q.x,q.z)&&cerca(q.x,q.z,50).includes(c26))
activar(14);assert.ok(!enCiclovia(q.x,q.z));activar();assert.ok(enCiclovia(q.x,q.z))

// Costo: se llama por carro y por cuadro.
let si=0;const N=2e6,t0=performance.now()
for(let k=0;k<N;k++)if(enCiclovia(1160+(k*7%200)-100,-2600+(k*13%5000)))si++
const ns=(performance.now()-t0)*1e6/N
assert.ok(ns<400,'enCiclovia tarda '+ns.toFixed(0)+' ns')
const t1=performance.now();for(let k=0;k<1e5;k++)cerca(1160,-2600+(k*13%5000),180)
console.log(`${lineas.length} líneas, ${(juego/1000).toFixed(2)} km (oficial ${(total/1000).toFixed(2)}); ${lineas.reduce((s,l)=>s+l.cruces.length,0)} cruces, ${lineas.reduce((s,l)=>s+l.cruces.filter(c=>c.principal).length,0)} principales; enCiclovia ${ns.toFixed(0)} ns, cerca ${((performance.now()-t1)/100).toFixed(1)} µs`)
