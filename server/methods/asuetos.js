import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	'eliminarAsueto' (data) {
		check(data,Object)
		Collections.Asuetos.remove(data)
	},
})
