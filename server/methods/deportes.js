import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({

  'createNewSport'(data){
    check(data,Schemas.deportes);
    return Collections.Deportes.insert(data);
  },

  'updateSport'(id,data){
    check(id,String);
    check(data,Schemas.deportes);
    return Collections.Deportes.update(id,data);
  },

});
