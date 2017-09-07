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
	'updatePago' (ids, data) {
		check(ids, Object);
	},
	//CORTES DE CAJA
	'createCorteDeCaja' (data) {
		check(data, Schemas.CorteDeCaja);
		return Collections.CortesDeCaja.insert(data);
	}
});
