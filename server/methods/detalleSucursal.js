import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	//MISC
	'createSerSuc' (data) {
		check(data, Schemas.ServicioSucursal);
		return Collections.ServiciosSucursal.insert(data);
	},
	'blockSerSuc' (id, data) {
		check(id, Object)
		check(data, Object)
		return Collections.ServiciosSucursal.update(id, data)
	},
	'createPreSuc' (data) {
		check(data, Schemas.PrendaSucursal);
		return Collections.PrendasSucursal.insert(data);
	}
});
