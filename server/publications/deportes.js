import { Collections } from "/lib/collections/schema"

Meteor.publish('deportes',function(query){
  check(query,Object);
  return Collections.Deportes.find(query);
});
