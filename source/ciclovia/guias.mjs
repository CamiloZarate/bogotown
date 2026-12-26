// Ajustes a mano del casado, por trazo oficial («TRAMO.trazo») y metros de su recorrido.
// guias: [desde, hasta, lado, nombre]. lado 1: calzada cuyo tránsito va en el sentido del trazo; -1: en contra.
export const guias={
 // Boyacá de la Calle 44 sur a la 39B sur: el trazo va por el separador; sigue la calzada oriental del resto de la avenida.
 'TRM13.0':[[8150,null,1]],
 // Calle 170: calzada norte hasta la Carrera 14 y luego la sur. El trazo cruza 250 m más al occidente, pero ahí el
 // separador no tiene paso y en la 14 sí.
 'TRM04.3':[[2540,2890,1,/Calle 170/],[2960,null,-1]],
 // Avenida Tintal: calzada oriental.
 'TRM16.0':[[2380,3640,-1,/Carrera 89/],[520,2330,1,/Calle 12/]],
}
// Trechos fuera de la calle: [desde, hasta, semiancho] conserva el trazo oficial (paso de la Boyacá) y sin semiancho va
// por la ciclorruta (Alameda El Porvenir, entre la Avenida Tintal y la Calle 49 sur).
export const libres={'TRM16.0':[[0,62,3],[3670,7270]]}
// Trazos cortos que son sólo el empalme de otro.
export const uniones=[['TRM04.1','TRM04.2']]
// Muñones de cruce que ya cubre otra línea.
export const recortes={'TRM05.1':null}
// Multa para pasar en línea recta de una calzada a otra: alta donde hay una calle que las une y el trazo debe usarla.
export const saltos={'TRM03.0':90,'TRM04.3':90}
