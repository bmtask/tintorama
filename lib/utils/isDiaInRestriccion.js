export function IsDiaInRestriccion(dayNum,diasPedidoObj) {
  var dictDias = {
    0:"domingo",
    1:"lunes",
    2:"martes",
    3:"miercoles",
    4:"jueves",
    5:"viernes",
    6:"sabado"
  };
  return diasPedidoObj[dictDias[dayNum]];
}
