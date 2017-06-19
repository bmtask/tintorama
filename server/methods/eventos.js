import { Schemas, Collections } from "/lib/collections/schema"

Meteor.methods({

  'createNewEvent'(data){
    check(data, Schemas.evento);
    return Collections.Eventos.insert(data);
  },

  'updateEvent'(id,data){
    check(id,Object);
    check(data, Schemas.evento);
    return Collections.Eventos.update(id,data);
  },

});
