import {Eventos} from "/lib/collections/eventos.js"

Meteor.publish('eventos',function(query){
  return Eventos.find(query);
});
