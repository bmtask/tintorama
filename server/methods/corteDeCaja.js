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
		check(ids, Array);
		check(data, String);
		return Collections.Pagos.update(
			{ _id: { $in: ids } },
			{ $set: { corteDeCaja: true, idCorteDeCaja: data } },
			{ multi: true }
		)
	},
	//CORTES DE CAJA
	'createCorteDeCaja' (data) {
		check(data, Schemas.CorteDeCaja);
		return Collections.CortesDeCaja.insert(data);
	}
});
