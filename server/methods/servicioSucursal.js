import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	//PAGOS
	'createSerSuc' (data) {
		check(data, Schemas.ServicioSucursal);
		return Collections.ServiciosSucursal.insert(data);
	},
	'blockSerSuc' (id, data) {
		check(id, Object)
		check(data, Object)
		return Collections.ServiciosSucursal.update(id, data)
	}
});
