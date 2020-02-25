import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";
import { callMethod } from '../../lib/utils/asyncMethod'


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
	//ENTREGAR REMISION
	'entregarRemision' (id,data) {
		check(id,Object);
		check(data,Schemas.Remision);
		if(data.fechaEntregada){
			data.fechaEntregada = moment(data.fechaEntregada).format('Y-MM-D')
			console.log(data.fechaEntregada)
		}
		return Collections.Remisiones.update(id, data);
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
				if (data=="cancelrem") {
					return true
				} else {
					throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
				}
			break;
			case 'cancelarPago':
				if (data=="canpago") {
					return true
				} else {
					throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
				}
			break;
			case 'cancelarEntrega':
				if (data=="canentrega") {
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
	'getRemisionByFolio'(folio){
		check(folio, String)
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
	'getPagosByCorte'(filtro){
		check(filtro, Match.Optional(Match.OneOf(Object, null)))
		const pagos = Collections.Pagos.find(filtro).fetch()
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
	},
	'cancelarEntregaRemision'(data){
		check(data, Match.Optional(Match.OneOf(Object, null)))
		const remision = Collections.Remisiones.update(data,{
			$set: {
				entregado: false
			}
		})
		return remision
	},
	'terminarRemision': async function(idRemision, idCliente, idSucursal, fechaEntrega, subtotal, total, cargo, descuentoTotal){
		check(idRemision, Match.Optional(Match.OneOf(String, null)))
		check(idCliente, Match.Optional(Match.OneOf(String, null)))
		check(idSucursal, Match.Optional(Match.OneOf(String, null)))
		check(fechaEntrega, Match.Optional(Match.OneOf(String, null)))
		check(subtotal, Match.Optional(Match.OneOf(Number, null)))
		check(total, Match.Optional(Match.OneOf(Number, null)))
		check(cargo, Match.Optional(Match.OneOf(Number, null)))
		check(descuentoTotal, Match.Optional(Match.OneOf(Number, null)))
		console.log('ejecutar terminar')
		const prendasRemision = Collections.PrendasRemision.find({ idRemision: idRemision }).fetch()
		const sucursal = Collections.Sucursales.findOne({ _id: idSucursal })
		const cliente = Collections.Clientes.findOne({ _id: idCliente })
		const remisionAbierta = Collections.Remisiones.findOne({ _id: idRemision })
		let subtotalCalculado = 0
		let redondeo = 0
		for (let x of prendasRemision) {
			subtotalCalculado = subtotalCalculado + x.importe
		}
		subtotalCalculado = parseFloat(subtotalCalculado.toFixed(2))
		let totalCalculado = subtotalCalculado + cargo - descuentoTotal
        // const getDecimals = Math.round((parseFloat(totalCalculado).toFixed(2)-parseFloat(totalCalculado).toFixed()) * 100)
        const getDecimals = Math.round((parseFloat(totalCalculado).toFixed(2)-Math.trunc(totalCalculado)) * 100)
        // console.log(getDecimals, parseFloat(totalCalculado).toFixed(2), Math.trunc(totalCalculado))
		switch(true){
			case (getDecimals === 0):
				redondeo = 0
			break
			case (getDecimals <= 49):
				redondeo = (-1) * (getDecimals / 100)
            break;
            case (getDecimals === 50):
                redondeo = 0
            break;
			case (getDecimals <= 99):
				redondeo = 1 - (getDecimals / 100)
			break;
			default: 
				redondeo = 0
			break;
		}
		totalCalculado = subtotalCalculado + cargo - descuentoTotal + redondeo
		console.log(totalCalculado, subtotalCalculado, redondeo, remisionAbierta._id)
		// return prendasRemision
		if (prendasRemision.length == 0) {
			return {
				result	: false,
				error	: 'No se pueden terminar remisiones sin servicios asignados'
			}
			// Materialize.toast('No se pueden terminar remisiones sin servicios asignados', 3000, 'red')
		} else {
			let trues = 0,
				falses = 0
			for (let x of prendasRemision) {
				const servicio = Collections.Servicios.findOne({ _id: x.idServicio })
				if (servicio.etiquetaRoja) {
					trues += 1
				} else {
					falses += 1
				}
			}
			if (trues == prendasRemision.length || falses == prendasRemision.length) {
				let dia = {}
				if (trues == 0) {
					const hoy = new Date(),
						day = hoy.getDay()
					dia = Collections.Dias.findOne({ dia: day })
				} else {
					dia = Collections.Dias.findOne({ dia: 0 })
                }
                if (!sucursal.etiquetas || !sucursal.etiquetas[`${dia._id}`]) {
                    throw new Meteor.Error("No se cuenta con etiqueta")
                }
				remisionAbierta.numPrendas = prendasRemision.length
				const idEtiqueta = sucursal.etiquetas[`${dia._id}`],
					etiqueta = Collections.Etiquetas.findOne({ _id: idEtiqueta }),
					numPrendasIndex = remisionAbierta.numPrendas - 1
				if (idEtiqueta != undefined) {
					let adeudoNuevo, estadoNuevo, entregadoNuevo, folioNuevo, 
						consecutivoSucursal, numeroConsecutivoNuevo, idEtiquetaNueva, fechaPagado, 
						newConsecutivoArray = etiqueta.numerosConsecutivos
					if (remisionAbierta.estado === 1 || remisionAbierta.estado === 2) {
						// REMISIÓN EN EDICIÓN
						const adeudoViejo = remisionAbierta.adeudo * (0 - 1)
						adeudoNuevo = totalCalculado - adeudoViejo - remisionAbierta.total
						entregadoNuevo = remisionAbierta.entregado
						folioNuevo = remisionAbierta.folio
						consecutivoSucursal = { $set: { consecutivo: sucursal.consecutivo } }
						numeroConsecutivoNuevo = remisionAbierta.numeroConsecutivo
						idEtiquetaNueva = remisionAbierta.idEtiqueta
						if (adeudoNuevo == 0) {
							estadoNuevo = 2
							fechaPagado = moment().format('Y-MM-D') 
						} else {
							estadoNuevo = 1
							fechaPagado = ''
						}
					} else {
						// REMISIÓN NUEVA
						const siglasFolio = sucursal.siglas,
							consecutivoFolio = sucursal.consecutivo
						adeudoNuevo = totalCalculado
						estadoNuevo = 1
						entregadoNuevo = false
						folioNuevo = siglasFolio + consecutivoFolio
						consecutivoSucursal = { $set: { consecutivo: consecutivoFolio + 1 } }
						numeroConsecutivoNuevo = remisionAbierta.numPrendas + "-" + numeral(etiqueta.numerosConsecutivos[numPrendasIndex]).format('000')
						idEtiquetaNueva = idEtiqueta
						if (newConsecutivoArray[numPrendasIndex] >= 999) {
							newConsecutivoArray[numPrendasIndex] = 1
						} else {
							newConsecutivoArray[numPrendasIndex] += 1
						}
					}
					if (adeudoNuevo >= 0) {
						const data = {
							$set: {
								total				: totalCalculado,
								adeudo				: adeudoNuevo,
								subtotal			: subtotalCalculado,
								redondeo			: redondeo,
								cargo				: cargo,
								descuento			: descuentoTotal,
								fechaEntrega		: fechaEntrega,
								idEtiqueta			: idEtiquetaNueva,
								numeroConsecutivo	: numeroConsecutivoNuevo,
								folio				: folioNuevo,
								entregado			: entregadoNuevo,
								estado				: estadoNuevo,
								idSucursal			: idSucursal,
								fechaCreacion		: moment().format('YYYY/MM/DD'),
								fechaPagado			: fechaPagado
							}
						}
						const consecutivoEtiqueta = { $set: { numerosConsecutivos: newConsecutivoArray } }
						try{
							Promise.all([
								callMethod('updateEtiqueta', { _id: idEtiqueta }, consecutivoEtiqueta),
								callMethod('updateSucursal', { _id: sucursal._id }, consecutivoSucursal),
								callMethod('updateRemision', { _id: remisionAbierta._id }, data)
							])
						}catch(error){
							return {
								result	: false,
								error	: 'Hubo un error creando la remision'
							}
						}
						return {
							result: true
						}
					} else {
						return {
							result	: false,
							error	: 'El nuevo total es menor a la cantidad abonada. Favor de ingresar un total válido'
						}
					}

				} else {
					return {
						result	: false,
						error	: 'Favor de asignar una etiqueta al día de hoy.'
					}
				}

			} else {
				return {
					result	: false,
					error	: 'Realizar remisión separada para servicios urgentes'
				}
			}
		}
	},
});
