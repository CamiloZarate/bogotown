// Quién sale a la ciclovía: cabeza y cuerpo (dist/calle), prenda de ciclovia_ropa.mjs y en qué anda. `tono` acerca la piel a la de
// la calle bogotana; `craneo` agranda la cabeza de los más chiquitos; `pies` cambia tacones por
// los tenis de otra persona.
const OSCURO=[0x1b1d22,0x22262f,0x151517,0x2a3145,0x26364f],JEAN=[0x2c3b55],SOBRIO=[0x3f5b46,0x2c3e63,0x6b2430,0x8a8f94,0x3b3f45,0x7a6a52,0x1d4f7e]
export const FIGURAS=[
 {clave:'ruta1',cabeza:'oficina06',cuerpo:'oficina06',tono:[.95,.91,.86],ropa:['licra',{}],usos:['ruta','mtb']},
 {clave:'ruta2',cabeza:'hombre12',cuerpo:'oficina06',ropa:['licra',{larga:true,franja:false,zapatos:.8}],usos:['ruta','patin','mtb']},
 {clave:'ruta3',cabeza:'mujer07',cuerpo:'mujer08',pies:'enfermera01',mujer:1,tono:[.97,.92,.87],ropa:['licra',{manga:.6,zapatos:.85}],usos:['ruta','mtb','patin']},
 {clave:'trote1',cabeza:'hombre20',cuerpo:'oficina06',tono:[.93,.88,.82],ropa:['trote',{larga:true}],usos:['pie','patin']},
 {clave:'trote2',cabeza:'mujer08',cuerpo:'mujer08',pies:'enfermera01',mujer:1,tono:[.96,.91,.86],ropa:['trote',{licra:true,larga:false}],tintes:{abajo:OSCURO},usos:['pie','mtb','patin']},
 {clave:'trote3',cabeza:'enfermera01',cuerpo:'enfermera01',mujer:1,ropa:['trote',{licra:true,larga:false,manga:.62}],tintes:{abajo:OSCURO},usos:['pie','urbana']},
 {clave:'barbado',cabeza:'hombre17',cuerpo:'hombre17',ropa:['calle',{}],usos:['pie','urbana','mtb','patineta']},
 {clave:'mayor1',cabeza:'hombre05',cuerpo:'hombre20',tono:[.93,.88,.83],ropa:['sudadera',{}],tintes:{arriba:SOBRIO,abajo:OSCURO},usos:['pie','urbana']},
 {clave:'mayor2',cabeza:'mujer68',cuerpo:'enfermera01',mujer:1,tono:[.96,.92,.88],ropa:['sudadera',{claroPantalon:.45}],tintes:{arriba:SOBRIO,abajo:OSCURO},usos:['pie'],escala:.95},
 {clave:'afro',cabeza:'hombre04',cuerpo:'hombre04',ropa:['calle',{}],tintes:{arriba:[0x3b3f45,0x2c3e63,0x5b2430,0x2f4a3a,0x20242b]},usos:['pie','mtb','patineta']},
 {clave:'papa',cabeza:'oficina05',cuerpo:'hombre20',ropa:['calle',{zapatos:.8}],usos:['pie','urbana','mtb']},
 {clave:'universitaria',cabeza:'mujer04',cuerpo:'mujer08',pies:'enfermera01',mujer:1,tono:[.95,.9,.84],ropa:['calle',{zapatos:.85}],usos:['pie','urbana']},
 {clave:'nino',cabeza:'nino01',cuerpo:'nino01',nino:1,craneo:1.1,tono:[.95,.9,.84],ropa:['sudadera',{}],usos:['nino']},
 {clave:'nina',cabeza:'nina01',cuerpo:'nina01',mujer:1,nino:1,craneo:1.08,tono:[.95,.9,.84],ropa:['sudadera',{}],usos:['nino','nina']},
 {clave:'chiquito',cabeza:'nino01',cuerpo:'nina01',nino:1,craneo:1.17,tono:[.9,.83,.76],ropa:['calle',{zapatos:.6}],usos:['nina','silla']},
 {clave:'chiquita',cabeza:'nina01',cuerpo:'nino01',mujer:1,nino:1,craneo:1.17,tono:[1,.96,.92],ropa:['sudadera',{claroPantalon:.6}],usos:['nina','silla']}
]
