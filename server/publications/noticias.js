import {Collections} from "/lib/collections/schema"

Meteor.publish('noticias',function(query){
  check(query,Object);
  return Collections.Noticas.find(query);
});

Meteor.publish('blogScroll', function (limit, query) {
	check(limit, Number)
    check(query, Object)
	// Meteor._sleepForMs(1000)
	return Collections.Noticias.find(query, {
		sort: { createdAt: -1 },
		limit
	})
})
