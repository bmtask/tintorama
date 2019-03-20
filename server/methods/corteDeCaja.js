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
	},
	'eliminarPago' (data) {
		check(data, Object);
		const pago = Collections.Pagos.findOne(data)
		if(pago && pago.cantidad){
			Collections.Pagos.remove(data)
			const remision = Collections.Remisiones.findOne({ _id: pago.idRemision })
			const adeudo = (remision && remision.adeudo ? remision.adeudo : 0) + pago.cantidad
			Collections.Remisiones.update({ _id: pago.idRemision }, {
				$set: {
					adeudo: adeudo,
					estado: 1
				}
			})
		}
		return
	}
});
