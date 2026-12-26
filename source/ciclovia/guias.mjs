// Ajustes a mano del casado, por trazo oficial («TRAMO.trazo») y metros de su recorrido.
// guias: [desde, hasta, lado, nombre]. lado 1: calzada cuyo tránsito va en el sentido del trazo; -1: en contra.
export const guias={
 // Boyacá de la Calle 44 sur a la 39B sur: el trazo va por el separador; sigue la calzada oriental del resto de la avenida.
 'TRM13.0':[[8150,null,1]],
 // Calle 170: calzada norte hasta la Carrera 14 y luego la sur. El trazo cruza 250 m más al occidente, pero ahí el
 // separador no tiene paso y en la 14 sí.
 'TRM04.3':[[2540,2825,1,/Calle 170/],[2940,null,-1]],
 // Avenida Tintal: calzada oriental.
 'TRM16.0':[[2380,3640,-1,/Carrera 89/],[520,2330,1,/Calle 12/]],
}
// Trechos fuera de la calle: [desde, hasta, semiancho] conserva el trazo oficial (paso de la Boyacá) y sin semiancho va
// por la ciclorruta (Alameda El Porvenir, entre la Avenida Tintal y la Calle 49 sur).
export const libres={'TRM16.0':[[0,62,3],[3670,4752],[4838,7290]]}
// Trazos cortos que son sólo el empalme de otro.
export const uniones=[['TRM04.1','TRM04.2']]
// Muñones de cruce que ya cubre otra línea.
export const recortes={'TRM05.1':null}
// Multa para pasar en línea recta de una calzada a otra: alta donde hay una calle que las une y el trazo debe usarla.
export const saltos={'TRM03.0':90,'TRM04.3':90}
// Donde una cerca, una obra o una casa del juego muerde la calzada: [desde, hasta, corrimiento, semiancho], en el mapa.
export const corridas={
 'TRM01.0':[[[-4281,-2410],[-4279,-2510],-3,3.6]],
 'TRM03.1':[[[97.6,540],[103.7,800],.6,4.7]],
 'TRM09.0':[[[1964.2,8496],[1960.7,8525],-1.9,2]],
}
// Donde no se sigue a ras: la estación Avenida Primero de Mayo del metro ocupa la glorieta de la Carrera 50, y en la
// Calle 26 con Carrera 60 el trazo pasa de una calzada a la otra por encima de TransMilenio.
export const cortes={
 'TRM07.0':[[[-3037.5,10791],[-3045.5,10842]]],
 'TRM09.0':[[[-3092,5284],[-3106,5312]]],
 'TRM10.0':[[[-3094,5283],[-3112,5304]]],
}
// Trazo a mano entre dos distancias. 16: la alameda no tiene puente propio en el canal y usa el de la calle vecina.
// 04: paso del separador de la 170 en la Carrera 14.
export const desvios={'TRM04.3':[[2800,3230,[[-1818,-7972],[-1835.4,-7965.4],[-1856,-7951.7],[-1879,-7940.4],[-1886.7,-7930],[-1888,-7916],[-1915.8,-7905.6],[-2084.6,-7851]]]],'TRM16.0':[[4735,4822,[[-9592.7,8363.7],[-9598.7,8380],[-9599.4,8387.8],[-9594,8394.5]]]]}
