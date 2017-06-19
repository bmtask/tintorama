// import {JuegosEspeciales} from "/lib/collections/juegosEspeciales.js";
import { Schemas, TabularTables } from "/lib/collections/schema.js";
import {Collections} from "/lib/collections/schema.js"

Meteor.methods({

'createJuegoEspecial'(data){
  check(data,Schemas.juegoEspecial);
  return Collections.JuegosEspeciales.insert(data);
  /*{
    nombre:nombre del juego especial,
    sportId:Id del deporte al que se le agrega el juego especial
    bloqueado:false/true (desbloqueado/bloqueado)
  }*/
},

'updateJuegoEspecial'(id,data){
  check(id,Object);
  check(data,Schemas.juegoEspecial);
  return Collections.JuegosEspeciales.update(id,data);
},

})
