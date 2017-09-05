import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	//PAGOS
	'createPago' (data) {
		check(data, Schemas.Pago);
		return Collections.Pagos.insert(data);
	},
	'deletePago' (data) {
		check(data, Object);
		return Collections.Pagos.remove(data);
	},
	//CORTES DE CAJA
	'createCorteDeCaja' (data) {

	}
});
