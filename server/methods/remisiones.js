import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	//REMISIONES
	'createRemision' (data) {
		check(data,Schemas.Remision);
		return Collections.Remisiones.insert(data);
	},
	'updateRemision' (id,data) {
		check(id,Object);
		check(data,Schemas.Remision);
		return Collections.Remisiones.update(id, data);
	},
	'deleteRemision' (data) {
		check(data,Object);
		return Collections.Remisiones.update(data, {
			$set:{
				cancelado:1
			}
		})
		// return Collections.Remisiones.remove(data);
	},
	//PRENDAS EN REMISIONES
	'createPrendaRemision' (data) {
		check(data,Schemas.PrendaRemision)
		return Collections.PrendasRemision.insert(data);
	},
	'updatePrendaRemision' (id, data) {
		check(id, Object);
		check(data, Schemas.PrendaRemision);
		return Collections.PrendasRemision.update(id, data);
	},
	'deletePrendaRemision' (data) {
		check(data, Object);
		return Collections.PrendasRemision.remove(data);
	},
	// EDICION DE COMENTARIOS DE CLIENTE
	'updateNotaCliente' (id, data) {
		check(id, Object)
		check(data, Object)
		return Collections.Clientes.update(id, data)
	},
	// EDICION DE CONSECUTIVOS
	// ETIQUETA
	'updateEtiqueta' (id, data) {
		check(id, Object)
		check(data, Schemas.Etiqueta)
		return Collections.Etiquetas.update(id, data)
	},
	// SUCURSAL
	'updateSucursal' (id, data) {
		check(id, Object)
		check(data, Schemas.Sucursal)
		return Collections.Sucursales.update(id, data)
	},
	'verifyPassword' (id, data, concepto) {
		check(data, String)
		check(id, Object)
		check(concepto, String)
		switch (concepto) {
			case 'devolucion':
			if (data=="DEVREM") {
				return true
			} else {
				throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
			}
				break;
			case 'cancelar':
				if (data=="canrem") {
					return true
				} else {
					throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
				}
					break;
			case 'reimpresion':
				if (data=="imprimir1") {
					return true
				} else {
					throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
				}
					break;
			case 'edicion':
				if (data=="modrem") {
						return true
					} else {
						throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
					}
						break;
			default:
		}
	},
	'checkFacturado'(idRemision){
		check(idRemision, String)
		let currentFactura = Collections.Remisiones.findOne(idRemision)
		if (!currentFactura || (currentFactura.facturado == undefined || currentFactura.facturado == false)) {
			return false
		} else {
			let linksFactura = {
				xml:currentFactura.archivosFactura.xmlPath,
				pdf:currentFactura.archivosFactura.pdfPath
			}
			return linksFactura
		}
	},
	'getPrendasRemision'(idRemisionAbierta, idRemisionPendiente){
		check(idRemisionAbierta, Match.Optional(Match.OneOf(String, null)))
		check(idRemisionPendiente, Match.Optional(Match.OneOf(String, null)))
		let prendasRemision
		if(idRemisionAbierta){
			prendasRemision = Collections.PrendasRemision.find({
				idRemision: idRemisionAbierta
			}).fetch()
		}else if(idRemisionPendiente){
			prendasRemision = Collections.PrendasRemision.find({
				idRemision: idRemisionPendiente
			}).fetch()
		}
		return prendasRemision
	},
	'remisionInfo'(idRemisionAbierta, idRemisionPendiente, idSucursal){
		check(idRemisionAbierta, Match.Optional(Match.OneOf(String, null)))
		check(idRemisionPendiente, Match.Optional(Match.OneOf(String, null)))
		check(idSucursal, Match.Optional(Match.OneOf(String, null)))
		const sucursal = Collections.Sucursales.findOne({
			_id: idSucursal
		})
		const remisionAbierta = Collections.Remisiones.findOne({
			_id: idRemisionAbierta
		})
		const remisionPendiente = Collections.Remisiones.findOne({
			_id: idRemisionPendiente
		})
		let remisionSiguiente = '', remisionAnterior = '', cliente = '', prendasRemision = []
		if(remisionAbierta){
			remisionSiguiente = Collections.Remisiones.findOne({ 
				$and: [
					{ createdAt: { $gt: remisionAbierta.createdAt }},
					{ idSucursal: remisionAbierta.idSucursal }
				]
			})
			remisionAnterior = Collections.Remisiones.findOne({ 
				$and:[
					{ createdAt: { $lt: remisionAbierta.createdAt }},
					{ idSucursal: remisionAbierta.idSucursal }
				]
			})
		}
		if(remisionAbierta){
			cliente = Collections.Clientes.findOne({
				_id: remisionAbierta.idCliente
			})
			prendasRemision = Collections.PrendasRemision.find({
				idRemision: idRemisionAbierta
			}).fetch()
		}else if(remisionPendiente){
			cliente = Collections.Clientes.findOne({
				_id: remisionPendiente.idCliente
			})
			prendasRemision = Collections.PrendasRemision.find({
				idRemision: idRemisionPendiente
			}).fetch()
		}
		const pagos = Collections.Pagos.find({ idRemision: idRemisionAbierta }).fetch()
		const pagosConCorte = Collections.Pagos.findOne({ idRemision: idRemisionAbierta, corteDeCaja: true })
		return {
			sucursal			: sucursal,
			remisionAbierta		: remisionAbierta,
			remisionPendiente	: remisionPendiente,
			remisionAnterior	: remisionAnterior ? remisionAnterior._id : '',
			remisionSiguiente	: remisionSiguiente ? remisionSiguiente : '',
			cliente				: cliente,
			prendasRemision		: prendasRemision,
			pagos				: pagos,
			pagosConCorte		: pagosConCorte
		}
	},
	'remisionEditar'(idPrendaRemision){
		check(idPrendaRemision, Match.Optional(Match.OneOf(String, null)))
		const prendaRemision = Collections.PrendasRemision.findOne({ _id: idPrendaRemision })
		const prendaGlobal = Collections.Prendas.findOne({ _id: prendaRemision.idPrenda })
		const prendaSucursal = Collections.PrendasSucursal.findOne({ _id: prendaRemision.idPrendaSucursal })
		const categoria = Collections.Categorias.findOne({ _id: prendaGlobal.idCategoria })
		const servicioSucursal = Collections.ServiciosSucursal.findOne({ _id: prendaRemision.idServicioSucursal })
		// console.log(prendaRemision)
		const servicio = Collections.Servicios.findOne({ _id: servicioSucursal ? servicioSucursal.idServicio : '' })
		// console.log({
		// 	prendaRemision		: prendaRemision,
		// 	prendaGlobal		: prendaGlobal,
		// 	prendaSucursal		: prendaSucursal,
		// 	categoria			: categoria,
		// 	servicioSucursal	: servicioSucursal,
		// 	servicio			: servicio
		// })
		return {
			prendaRemision		: prendaRemision,
			prendaGlobal		: prendaGlobal,
			prendaSucursal		: prendaSucursal,
			categoria			: categoria,
			servicioSucursal	: servicioSucursal,
			servicio			: servicio
		}
	},
	'getRemisionByFolio'(idRemision){
		check(idRemision, String)
		const idRemisionFolio = Collections.Remisiones.findOne({ folio: folio })
		return idRemisionFolio
	},
	'getRemisionById'(idRemision){
		check(idRemision, Match.Optional(Match.OneOf(String, null)))
		const remision = Collections.Remisiones.findOne({ _id: idRemision })
		return remision
	},
	'getPagosByRemision'(idRemision){
		check(idRemision, Match.Optional(Match.OneOf(String, null)))
		const pagos = Collections.Pagos.find({ idRemision: idRemision }).fetch()
		return pagos
	},
	'getServicioSucursalByServicio'(idSerSuc){
		check(idSerSuc, Match.Optional(Match.OneOf(String, null)))
		const servicioSucursal = Collections.ServiciosSucursal.findOne({ idServicio: idSerSuc })
		return servicioSucursal
	},
	'getServicioSucursalByServicioAndSucursal'(idServicio, idSucursal){
		check(idServicio, Match.Optional(Match.OneOf(String, null)))
		check(idSucursal, Match.Optional(Match.OneOf(String, null)))
		const servicioSucursal = Collections.ServiciosSucursal.findOne({ idSucursal: idSucursal, idServicio: idServicio })
		return servicioSucursal
	},
	'getPrendasSucursalByPrenda'(idPrenda){
		check(idPrenda, Match.Optional(Match.OneOf(String, null)))
		const prendasSucursal = Collections.PrendasSucursal.findOne({ _id: idPrenda })
		return prendasSucursal
	},
	'getPrendasById'(idPrenda){
		check(idPrenda, Match.Optional(Match.OneOf(String, null)))
		const prendas = Collections.Prendas.findOne({ _id: idPrenda })
		return prendas
	},
	'getPrendasRemisionByRemision'(idRemision){
		check(idRemision, Match.Optional(Match.OneOf(String, null)))
		const prendasRemision = Collections.PrendasRemision.find({ idRemision: idRemision }).fetch()
		return prendasRemision
	},
	'getCategoriasById'(idCategoria){
		check(idCategoria, Match.Optional(Match.OneOf(String, null)))
		const categoria = Collections.Categorias.findOne({ _id: idCategoria })
		return categoria
	},
	'getCategoriasBySiglas'(siglasCat){
		check(siglasCat, Match.Optional(Match.OneOf(String, null)))
		const categorias = Collections.Categorias.findOne({ sigla: siglasCat })
		return categorias
	},
	'getClientById'(idCliente){
		check(idCliente, Match.Optional(Match.OneOf(String, null)))
		const cliente = Collections.Clientes.findOne(idCliente)
		return cliente
	},
	'getInfoAutorun3'(idCliente, idSucursal){
		check(idCliente, Match.Optional(Match.OneOf(String, null)))
		check(idSucursal, Match.Optional(Match.OneOf(String, null)))
		const sucursal = Collections.Sucursales.findOne({ _id: idSucursal })
		const serviciosSucursal = Collections.ServiciosSucursal.find({ idSucursal: idSucursal, bloqueado: false }).fetch()
		const cliente = Collections.Clientes.findOne({ _id: idCliente })
		const servicios = Collections.Servicios.find().fetch()
		const tiposDePago = Collections.TiposDePago.find().fetch()
		const asuetos = Collections.Asuetos.find().fetch()
		return {
			servicios			: servicios,
			tiposDePago			: tiposDePago,
			asuetos				: asuetos,
			sucursal			: sucursal,
			cliente				: cliente,
			serviciosSucursal	: serviciosSucursal
		}
	}
});
