import { Collections } from "/lib/collections/schema"

Meteor.publish('remisionesAll',function(){
  return Collections.Remisiones.find();
});
