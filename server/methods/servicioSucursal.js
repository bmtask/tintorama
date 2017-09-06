import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	//PAGOS
	'createSerSuc' (data) {
		check(data, Schemas.ServicioSucursal);
		return Collections.ServiciosSucursal.insert(data);
	}
});
