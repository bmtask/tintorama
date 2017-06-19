import {Noticias} from "/lib/collections/noticias.js";
import { Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({

  'createNews'(data){
    check(data,Schemas.noticias);
    return Noticias.insert(data);
  },

  'updateNews'(id,data){
    check(id,Object);
    check(data,Schemas.noticias);
    return Noticias.update(id,data);
  },

  'deleteNews'(data){
    check(data,Object);
    return Noticias.remove(data);
  },

});
