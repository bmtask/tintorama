import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js"
import { callMethod } from '../../lib/utils/asyncMethod'

Meteor.methods({
	async 'abonarRemision' (idRemision, idSucursal, idTipoDePago, abono, adeudoPrev) {
		check(idRemision, Match.Optional(Match.OneOf(String, null)))
		check(idTipoDePago, Match.Optional(Match.OneOf(String, null)))
		check(idSucursal, Match.Optional(Match.OneOf(String, null)))
		check(abono, Match.Optional(Match.OneOf(Number, null)))
		check(adeudoPrev, Match.Optional(Match.OneOf(Number, null)))
		const remision = Collections.Remisiones.findOne({ _id: idRemision })
		const adeudo = remision.adeudo
		if (adeudo === 0) {
			return {
				result	: false,
				error	: 'Error, Remision ya pagada'
			}
		}
		// calcular adeudo
		let nuevaDeuda2 = adeudo - abono
			data = {
				idTipoDePago: idTipoDePago,
				cantidad: abono,
				corteDeCaja: false,
				fecha: moment().format(),
				idRemision: idRemision,
				idSucursal: idSucursal,
			}
		nuevaDeuda2 = nuevaDeuda2.toFixed(2)
		let nuevaDeuda = parseFloat(nuevaDeuda2)
		let updateRemisionData = { 
			$set: {  
				adeudo: nuevaDeuda
			}
		}
		if (nuevaDeuda === 0) {
			updateRemisionData.$set['estado']= 2,
			updateRemisionData.$set['fechaPagado']= moment().format('Y-MM-D') 
		}
		let createPagoReturn, updateRemisionReturn
		try {
			createPagoReturn = await callMethod('createPago', data)
			updateRemisionReturn = await callMethod('updateRemision', { _id: idRemision }, updateRemisionData)
		} catch(e) {
			console.log(e)
			if (createPagoReturn) {
				await callMethod('deletePago', { _id: createPagoReturn })
			}
			return {
				result	: false,
				error	: 'Hubo un error creando la remision'
			}
		}
		return {
			result	: true
		}
	},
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
