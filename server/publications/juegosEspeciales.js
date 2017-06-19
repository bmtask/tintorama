import {JuegosEspeciales} from "/lib/collections/juegosEspeciales.js"

Meteor.publish('juegosEspeciales',function(query){
  return JuegosEspeciales.find(query);
});
