// Ajustes a mano del casado, por trazo oficial («TRAMO.trazo») y metros de su recorrido.
// guias: [desde, hasta, lado, nombre]. lado 1: calzada cuyo tránsito va en el sentido del trazo; -1: en contra.
export const guias={
 // Boyacá de la Calle 44 sur a la 39B sur: el trazo va por el separador; sigue la calzada oriental del resto de la avenida.
 'TRM13.0':[[8150,null,1]],
 // Calle 170: trazo por el separador, siempre más cerca de la calzada sur.
 'TRM04.3':[[2560,null,-1]],
 // Avenida Tintal: calzada oriental.
 'TRM16.0':[[2380,3640,-1,/Carrera 89/],[520,2330,1,/Calle 12/]],
}
// Trechos sin calle: alamedas y parques. [desde, hasta, semiancho].
export const libres={'TRM16.0':[[3660,7280,3]]}
// Trazos cortos que son sólo el empalme de otro.
export const uniones=[['TRM04.1','TRM04.2']]
// Muñones de cruce que ya cubre otra línea.
export const recortes={'TRM05.1':null}
