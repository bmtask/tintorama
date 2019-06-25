import { Collections } from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker'
import { callMethod } from '../../../lib/utils/asyncMethod'

Template.remisiones.onCreated(function () {
	const instance = this
	instance.date = moment().format('YYYY/MM/DD')
	instance.operador = new ReactiveField(Meteor.user().profile.name + ' ' + Meteor.user().profile.apellido)
	instance.servicioSucursal = new ReactiveField()
	instance.idCliente = new ReactiveField()
	instance.prenda = new ReactiveField({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
	instance.idPrenda = new ReactiveField()
	instance.categoria = new ReactiveField({ nombre: "Seleccionar Grupo" })
	instance.idCat = new ReactiveField()
	instance.remPendientes = new ReactiveField()
	instance.clienteSeleccionado = new ReactiveField()
	instance.tableBuscarClientes = new ReactiveField({})
	instance.tableBuscarPrendas = new ReactiveField({})
	instance.tablePendientesCliente = new ReactiveField({})
	instance.cantidadServicio = new ReactiveField(1)
	instance.numPrendas = new ReactiveField(0)
	instance.piezas = new ReactiveField(0)
	instance.precio = new ReactiveField()
	instance.remisionAbierta = new ReactiveField()
	instance.remisionPendiente = new ReactiveField()
	instance.idRemisionAbierta = new ReactiveField(window.localStorage.remisionAbierta)
	instance.idRemisionPendiente = new ReactiveField(window.localStorage.remisionPendiente)
	instance.prendasRemision = new ReactiveField([])
	instance.servicios = new ReactiveField()
	instance.serviciosSelect = new ReactiveField()
	instance.servicioSucursalSelect = new ReactiveField({ porcentajeCobro: 1 })
	instance.idRemision = new ReactiveField(false)
	instance.idPrendaRemision = new ReactiveField(false)
	instance.cargo = new ReactiveField(0)
	instance.redondeo = new ReactiveField(0)
	instance.descuento = new ReactiveField(0)
	instance.descuentoPorcentual = new ReactiveField(0)
	instance.descuentoContado = new ReactiveField(0)
	instance.descuentoTotal = new ReactiveField(0)
	instance.notaCliente = new ReactiveField()
	instance.tablePrendasRemision = new ReactiveField({ hide: 'all' })
	instance.tablePrendasRemisionDetalle = new ReactiveField({ hide: 'all' })
	instance.dias = new ReactiveField()
	instance.sucursal = new ReactiveField()
	instance.asuetos = new ReactiveField()
	instance.remisionCerrada = new ReactiveField(false)
	instance.etiquetaActual = new ReactiveField()
	// const diasSub = instance.subscribe('simplePublish', 'Dias', {}),
	// 	etiquetasSub = instance.subscribe('simplePublish', 'Etiquetas', { })
	instance.prendaRemisionServicio = new ReactiveField()
	instance.prendaRemisionCantidadServicio = new ReactiveField()
	instance.prendaRemisionGrupo = new ReactiveField()
	instance.prendaRemisionImporte = new ReactiveField()
	instance.prendaRemisionNotas = new ReactiveField()
	instance.remisionAdeudo = new ReactiveField(0)
	instance.remisionAbono = new ReactiveField(0)
	instance.remisionPagada = new ReactiveField(false)
	instance.remisionEntregada = new ReactiveField(false)
	instance.remisionFacturada = new ReactiveField(false)
	instance.facturaLinks = new ReactiveField()
	instance.editLock = new ReactiveField(true)
	instance.cancelarLock = new ReactiveField(false)
	instance.catalyzer = new ReactiveField(0)
	instance.catalyzer2 = new ReactiveField(0)
	instance.catalyzerNav = new ReactiveField(0)
	instance.catalyzerFolio = new ReactiveField(0)
	instance.subscriptionReady = new ReactiveField(false)
	instance.modalPrendaAbierto = new ReactiveField(false)
	instance.abonando = new ReactiveField(false)
	// !!!!!!!!!! //
	instance.idRemisionAnterior = new ReactiveField()
	instance.idRemisionSiguiente = new ReactiveField()
	// !!!!!!!!!! //
	instance.piezasTotales = new ReactiveField(0)
	instance.piezasTentativo = new ReactiveField(0)
	instance.dismissFalse = { dismissible: false }
	Session.set('toastRemSucursal', false)
	Session.set('toastRemPagos', false)
	Session.set('entregadoNoCanel', false)
	Session.set('pagadoNoCanel', false)
	Session.set('noSucNoCancel', false)
	Session.set('corteCajaNoCancel', false)
	Session.set('pagoDemas', false)
	Session.set('elegirTipoPago', false)
	Session.set('devolucionExitosa', false)
	instance.remisionesId = new ReactiveField([])
	instance.autorun(async function (){
		try{
			const idRemisionAbierta = instance.idRemisionAbierta()
			const idRemisionPendiente = instance.idRemisionPendiente()
			const idSucursal = window.localStorage.sucursal
			console.log('solicitar info - ', idRemisionAbierta, idRemisionPendiente, idSucursal)
			const result = await callMethod('remisionInfo', idRemisionAbierta, idRemisionPendiente, idSucursal)
			console.log(result)
			instance.sucursal(result.sucrusal)
			instance.remisionAbierta(result.remisionAbierta)
			instance.remisionPendiente(result.remisionPendiente)
			instance.prendasRemision(result.prendasRemision)
			if (instance.remisionPendiente() && instance.remisionPendiente().facturado) {
				instance.remisionFacturada(true)
			} else {
				instance.remisionFacturada(false)
			}
			instance.idRemision({ idRemision: instance.remisionPendiente() ? instance.remisionPendiente()._id : '' })
			instance.idRemisionAnterior(result.remisionAnterior)
			instance.idRemisionSiguiente(result.remisionSiguiente)
			//autorun 2
			instance.catalyzer()
			instance.catalyzerFolio()
			// const remisionAbierta = window.localStorage.remisionAbierta ? window.localStorage.remisionAbierta : ''
			// let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', { _id: remisionAbierta })
			if (idRemisionPendiente) {
				if (!instance.remisionPendiente() || instance.remisionPendiente().facturado == undefined || instance.remisionPendiente().facturado == false) {
					instance.remisionFacturada(false)
				} else {
					instance.remisionFacturada(true)
				}
				instance.idRemision({ idRemision: instance.remisionPendiente() ? instance.remisionPendiente()._id : '' })
				instance.remisionAbierta(result.remisionPendiente)
				instance.idCliente(instance.remisionAbierta() ? {_id: instance.remisionAbierta().idCliente} : {_id: ''})
				instance.remPendientes({
					idCliente: instance.idCliente()._id,
					$or:
						[
							{ entregado: false },
							{ estado: 1 }
						]
				})
				instance.clienteSeleccionado(result.cliente)
				// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.remisionAbierta().idCliente))
				instance.numPrendas((instance.remisionAbierta() && instance.remisionAbierta().numPrendas) ? instance.remisionAbierta().numPrendas : 0)
				let Call = result.prendasRemision
				// let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionPendiente }).fetch()
				let contadorPiezas = 0
				for (let rem of Call) {
					contadorPiezas += rem.piezas
				}
				instance.piezasTotales(contadorPiezas)
			} else if (window.localStorage.remisionAbierta) {
				instance.idRemision({ idRemision: idRemisionAbierta })
				// instance.idRemision({ idRemision: window.localStorage.remisionAbierta })
				instance.remisionAbierta(result.remisionAbierta)
				// instance.remisionAbierta(Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }))
				// console.log('Remision abierta', Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }))
				instance.idCliente(instance.remisionAbierta() ? {_id: instance.remisionAbierta().idCliente} : {_id: ''})
				instance.remPendientes({
					idCliente: instance.idCliente()._id,
					$or:
						[
							{ entregado: false },
							{ estado: 1 }
						]
				})
				let Call = result.prendasRemision
				// let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionAbierta }).fetch()
				let contadorPiezas = 0
				for (let rem of Call) {
					contadorPiezas += rem.piezas
				}
				instance.piezasTotales(contadorPiezas)
				instance.clienteSeleccionado(result.cliente)
				// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.remisionAbierta().idCliente))
				instance.numPrendas(instance.remisionAbierta().numPrendas)
				instance.etiquetaActual(Collections.Etiquetas.findOne({ _id: instance.remisionAbierta().idEtiqueta }))
				// console.log(instance.remisionAbierta().idEtiqueta)
				instance.prendaRemisionServicio('Seleccionar un elemento de la tabla')
				instance.prendaRemisionCantidadServicio('--')
				instance.prendaRemisionGrupo('--')
				instance.prendaRemisionImporte('--')
				instance.prendaRemisionNotas('Seleccionar un elemento de la tabla para ver detalles')
				instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
				instance.categoria({ nombre: "Seleccionar Grupo" })
				instance.piezas(0)
				instance.piezasTotales()
				instance.remisionAdeudo(instance.remisionAbierta().adeudo.toFixed(2))
				instance.descuentoContado(instance.remisionAbierta().descuento)
				instance.cargo(instance.remisionAbierta().cargo)
				instance.redondeo(instance.remisionAbierta().redondeo ? instance.remisionAbierta().redondeo : 0)
				let abono = instance.remisionAbierta().total - instance.remisionAbierta().adeudo,
					estadoRemision = instance.remisionAbierta().estado,
					entragado = instance.remisionAbierta().entregado
				instance.remisionAbono(abono.toFixed(2))
				if (estadoRemision != 0) {
					instance.remisionCerrada(true)
					if (estadoRemision == 2) {
						instance.remisionPagada(true)
					} else {
						instance.remisionPagada(false)
					}
				}
				if (entragado == true) {
					instance.remisionEntregada(true)
				} else {
					instance.remisionEntregada(false)
				}
			}
			if (window.localStorage.remisionAbierta) {
				let fechaCreacion = instance.remisionAbierta().createdAt
				// let fechaCreacion = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).createdAt
				let	today = new Date();
				if (fechaCreacion.getDate() === today.getDate() && fechaCreacion.getMonth() === today.getMonth()) {
					instance.editLock(false)
				} else {
					instance.editLock(true)
				}
				$(document).keydown(function (e) {

					// HOT KEY DEVOLUCION
					if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta) {
						let remAbierta = instance.remisionAbierta().idSucursal
						// let remAbierta = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).idSucursal
						if (remAbierta == window.localStorage.sucursal) {
							let entregado = instance.remisionAbierta().entregado
							// let entregado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).entregado
							let	facturado = instance.remisionAbierta().facturado
							// let	facturado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).facturado
							let	adeudo = instance.remisionAbierta().adeudo
							// let	adeudo = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).adeudo
							let	total = instance.remisionAbierta().total
							// let	total = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).total
							let	pagosRemision = result.pagos
							// let	pagosRemision = Collections.Pagos.find({ idRemision: window.localStorage.remisionAbierta }).fetch()
							// pagosCortados = pagosRemision.map( (x) => {
							// 	if (x.corteDeCaja==true) {
							// 		return x
							// 	}
							// })
							let pagoConCorte = result.pagoConCorte
							// let pagoConCorte = Collections.Pagos.findOne({ idRemision: window.localStorage.remisionAbierta, corteDeCaja: true })
							if (entregado == false && facturado == undefined && pagosRemision.length >= 1 && pagoConCorte == undefined) {
								if (e.altKey) {
									if (e.keyCode == 68) {
										$('#devolucionModal').openModal();
										$('#devolucionPassword').focus();
										e.preventDefault()
									}
								}
							} else if (pagoConCorte != undefined) {
								if (e.altKey) {
									if (e.keyCode == 68) {
										//Materialize.toast('Existe un corte de caja con el pago que desea cancelar', 3000, 'red')
										Session.set('corteCajaNoCancel', true)
									}
								}
							}
							else if (adeudo == total) {
								if (e.altKey) {
									if (e.keyCode == 68) {
										// Materialize.toast('No existen pagos todavía.', 3000, 'red')
										Session.set('toastRemPagos', true)
									}
								}
							}
						} else if (e.altKey) {
							e.preventDefault()
							if (e.keyCode == 68) {
								// Materialize.toast('Solo se pueden hacer devoluciones en la sucursal que se creó la remisión.', 4000, 'red')
								Session.set('toastRemSucursal', true)
							}
						}
					}
				});
			}
		}catch(error){
			console.log('error: ', error)
		}
	})
	//autorun 1
	instance.autorun(function () {
		// instance.catalyzerNav()
		// instance.catalyzerFolio()
		// const remisionAbierta = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta })
		// console.log(remisionAbierta)
		// if (remisionAbierta != undefined) {
		// 	const remisionesAnteriores = Collections.Remisiones.find({ 
		// 		$and:[
		// 			{ createdAt: { $lt: remisionAbierta.createdAt }},
		// 			{ idSucursal: remisionAbierta.idSucursal }
		// 		]
		// 	}).fetch()
		// 	if (remisionesAnteriores.length == 0) {

		// 	} else {
		// 		instance.idRemisionAnterior(remisionesAnteriores[remisionesAnteriores.length - 1]._id)
		// 	}
		// 	const remisionesSiguientes = Collections.Remisiones.findOne({ 
		// 		$and: [
		// 			{ createdAt: { $gt: remisionAbierta.createdAt }},
		// 			{ idSucursal: remisionAbierta.idSucursal }
		// 		]
		// 	})
		// 	if (remisionesSiguientes == undefined) {

		// 	} else {
		// 		instance.idRemisionSiguiente(remisionesSiguientes._id)
		// 	}
		// }
	})
	instance.autorun(function () {
		if (Session.get('toastRemSucursal')) {
			Materialize.toast('Solo se pueden hacer devoluciones en la sucursal que se creó la remisión.', 4000, 'red')
			Session.set('toastRemSucursal', false)
		}
		if (Session.get('toastRemPagos')) {
			Materialize.toast('No existen pagos todavía.', 3000, 'red')
			Session.set('toastRemPagos', false)
		}
		if (Session.get('entregadoNoCanel')) {
			Materialize.toast('La remisión ya se encuentra entragada, ya no es posible cancelarla', 3000, 'red')
			Session.set('entregadoNoCanel', false)
		}
		if (Session.get('pagadoNoCanel')) {
			Materialize.toast('La remisión tiene pago(s), ya no es posible cancelarla', 3000, 'red')
			Session.set('pagadoNoCanel', false)
		}
		if (Session.get('noSucNoCancel')) {
			Materialize.toast('Esta remisión solo puede ser cancelada en la sucursal que se creó.', 4000, 'red')
			Session.set('noSucNoCancel', false)
		}
		if (Session.get('corteCajaNoCancel')) {
			Materialize.toast('Existe un corte de caja con el pago que desea cancelar', 3000, 'red')
			Session.set('corteCajaNoCancel', false)
		}
		if (Session.get('pagoDemas')) {
			Materialize.toast('No puede abonar mas de lo que debe', 3000, 'red')
			Session.set('pagoDemas', false)
		}
		if (Session.get('elegirTipoPago')) {
			Materialize.toast('Favor de elegir un tipo de pago', 3000, 'red')
			Session.set('elegirTipoPago', false)
		}
		if (Session.get('devolucionExitosa')) {
			Materialize.toast('Devolución exitosa', 3000, 'green')
			Session.set('devolucionExitosa', false)
		}
	});
	//autorun 2
	instance.autorun(function () {
		// instance.catalyzer()
		// instance.catalyzerFolio()
		// const remisionAbierta = window.localStorage.remisionAbierta ? window.localStorage.remisionAbierta : ''
		// let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', { _id: remisionAbierta })
		// if (window.localStorage.remisionPendiente && remisionesSub.ready()) {
		// 	if (Collections.Remisiones.findOne(window.localStorage.remisionPendiente).facturado == undefined || Collections.Remisiones.findOne(window.localStorage.remisionPendiente).facturado == false) {
		// 		instance.remisionFacturada(false)
		// 	} else {
		// 		instance.remisionFacturada(true)

		// 	}
		// 	instance.idRemision({ idRemision: window.localStorage.remisionPendiente })
		// 	instance.remisionAbierta(Collections.Remisiones.findOne({ _id: window.localStorage.remisionPendiente }))
		// 	instance.idCliente(instance.remisionAbierta().idCliente)
		// 	instance.remPendientes({
		// 		idCliente: instance.idCliente()._id,
		// 		$or:
		// 			[
		// 				{ entregado: false },
		// 				{ estado: 1 }
		// 			]
		// 	})
		// 	instance.clienteSeleccionado(Collections.Clientes.findOne(instance.remisionAbierta().idCliente))
		// 	instance.numPrendas(instance.remisionAbierta().numPrendas)
		// 	let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionPendiente }).fetch()
		// 	let contadorPiezas = 0
		// 	for (let rem of Call) {
		// 		contadorPiezas += rem.piezas
		// 	}
		// 	instance.piezasTotales(contadorPiezas)
		// } else if (window.localStorage.remisionAbierta && remisionesSub.ready()) {
		// 	instance.idRemision({ idRemision: window.localStorage.remisionAbierta })
		// 	instance.remisionAbierta(Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }))
		// 	console.log('Remision abierta', Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }))
		// 	instance.idCliente(instance.remisionAbierta().idCliente)
		// 	instance.remPendientes({
		// 		idCliente: instance.idCliente()._id,
		// 		$or:
		// 			[
		// 				{ entregado: false },
		// 				{ estado: 1 }
		// 			]
		// 	})
		// 	let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionAbierta }).fetch()
		// 	let contadorPiezas = 0
		// 	for (let rem of Call) {
		// 		contadorPiezas += rem.piezas
		// 	}
		// 	instance.piezasTotales(contadorPiezas)
		// 	instance.clienteSeleccionado(Collections.Clientes.findOne(instance.remisionAbierta().idCliente))
		// 	instance.numPrendas(instance.remisionAbierta().numPrendas)
		// 	instance.etiquetaActual(Collections.Etiquetas.findOne({ _id: instance.remisionAbierta().idEtiqueta }))
		// 	instance.prendaRemisionServicio('Seleccionar un elemento de la tabla')
		// 	instance.prendaRemisionCantidadServicio('--')
		// 	instance.prendaRemisionGrupo('--')
		// 	instance.prendaRemisionImporte('--')
		// 	instance.prendaRemisionNotas('Seleccionar un elemento de la tabla para ver detalles')
		// 	instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
		// 	instance.categoria({ nombre: "Seleccionar Grupo" })
		// 	instance.piezas(0)
		// 	instance.piezasTotales()
		// 	instance.remisionAdeudo(instance.remisionAbierta().adeudo.toFixed(2))
		// 	instance.descuentoContado(instance.remisionAbierta().descuento)
		// 	instance.cargo(instance.remisionAbierta().cargo)
		// 	let abono = instance.remisionAbierta().total - instance.remisionAbierta().adeudo,
		// 		estadoRemision = instance.remisionAbierta().estado,
		// 		entragado = instance.remisionAbierta().entregado
		// 	instance.remisionAbono(abono.toFixed(2))
		// 	if (estadoRemision != 0) {
		// 		instance.remisionCerrada(true)
		// 		if (estadoRemision == 2) {
		// 			instance.remisionPagada(true)
		// 		} else {
		// 			instance.remisionPagada(false)
		// 		}
		// 	}
		// 	if (entragado == true) {
		// 		instance.remisionEntregada(true)
		// 	} else {
		// 		instance.remisionEntregada(false)
		// 	}
		// }
		// if (window.localStorage.remisionAbierta && remisionesSub.ready()) {
		// 	let fechaCreacion = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).createdAt,
		// 		today = new Date();
		// 	if (fechaCreacion.getDate() === today.getDate() && fechaCreacion.getMonth() === today.getMonth()) {
		// 		instance.editLock(false)
		// 	} else {
		// 		instance.editLock(true)
		// 	}
		// 	$(document).keydown(function (e) {

		// 		// HOT KEY DEVOLUCION
		// 		if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta) {
		// 			let remAbierta = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).idSucursal
		// 			if (remAbierta == window.localStorage.sucursal) {
		// 				let entregado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).entregado,
		// 					facturado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).facturado,
		// 					adeudo = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).adeudo,
		// 					total = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).total,
		// 					pagosRemision = Collections.Pagos.find({ idRemision: window.localStorage.remisionAbierta }).fetch()
		// 				// pagosCortados = pagosRemision.map( (x) => {
		// 				// 	if (x.corteDeCaja==true) {
		// 				// 		return x
		// 				// 	}
		// 				// })
		// 				let pagoConCorte = Collections.Pagos.findOne({ idRemision: window.localStorage.remisionAbierta, corteDeCaja: true })
		// 				if (entregado == false && facturado == undefined && pagosRemision.length >= 1 && pagoConCorte == undefined) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							$('#devolucionModal').openModal();
		// 							$('#devolucionPassword').focus();
		// 							e.preventDefault()
		// 						}
		// 					}
		// 				} else if (pagoConCorte != undefined) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							//Materialize.toast('Existe un corte de caja con el pago que desea cancelar', 3000, 'red')
		// 							Session.set('corteCajaNoCancel', true)
		// 						}
		// 					}
		// 				}
		// 				else if (adeudo == total) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							// Materialize.toast('No existen pagos todavía.', 3000, 'red')
		// 							Session.set('toastRemPagos', true)
		// 						}
		// 					}
		// 				}
		// 			} else if (e.altKey) {
		// 				e.preventDefault()
		// 				if (e.keyCode == 68) {
		// 					// Materialize.toast('Solo se pueden hacer devoluciones en la sucursal que se creó la remisión.', 4000, 'red')
		// 					Session.set('toastRemSucursal', true)
		// 				}
		// 			}
		// 		}
		// 	});
		// }
	})
	instance.tiposDePago = new ReactiveField()
	//autorun 3
	instance.autorun(async function () {
		const idCliente = instance.idCliente() ? instance.idCliente() : { _id: '' }
		const idSucursal = window.localStorage.sucursal ? window.localStorage.sucursal : ''
		const remisionAbierta = window.localStorage.remisionAbierta ? window.localStorage.remisionAbierta : ''
		// console.log(idCliente, idSucursal)
		const result = await callMethod('getInfoAutorun3', idCliente._id, idSucursal)
		console.log(result, idCliente, idSucursal)
		// let clientesSub = instance.subscribe('simplePublish', 'Clientes', {_id: idCliente})
		// let	categoriasSub = instance.subscribe('simplePublish', 'Categorias', {})
		// let	prendasSub = instance.subscribe('simplePublish', 'Prendas', {})
		// let	prendasSucursalSub = instance.subscribe('simplePublish', 'PrendasSucursal', { idSucursal: idSucursal })
		// let	serviciosSub = instance.subscribe('simplePublish', 'Servicios', {})
		// let	servicioSucursalSub = instance.subscribe('simplePublish', 'ServiciosSucursal', { idSucursal: idSucursal, bloqueado: false })
		// let	sucursalSub = instance.subscribe('simplePublish', 'Sucursales', { _id: idSucursal })
		// let	tiposDePagoSub = instance.subscribe('simplePublish', 'TiposDePago', {})
		// let	asuetosSub = instance.subscribe('simplePublish', 'Asuetos', {})
		// let	pagosSub = instance.subscribe('simplePublish', 'Pagos', { idRemision: remisionAbierta })

		if (instance.idCliente()) {
			instance.subscriptionReady(true)
			instance.servicios(result.servicios)
			// instance.servicios(Collections.Servicios.find().fetch())
			instance.servicioSucursal(result.serviciosSucursal)
			// instance.servicioSucursal(Collections.ServiciosSucursal.find({}).fetch())
			instance.clienteSeleccionado(result.cliente)
			// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
			instance.sucursal(result.sucursal)
			// instance.sucursal(Collections.Sucursales.findOne({ _id: window.localStorage.sucursal }))
			instance.tiposDePago(result.tiposDePago)
			// instance.tiposDePago(Collections.TiposDePago.find().fetch())
			instance.asuetos(result.asuetos)
			// instance.asuetos(Collections.Asuetos.find().fetch())

			// let listaServicios = instance.servicioSucursal().map( (x) => {
			// 	instance.servicios(Collections.Servicios.findOne({_id:x.idServicio}))
			// 	let servicio = Collections.Servicios.findOne({_id:x.idServicio})
			// 	x.nombre = servicio.nombre
			// 	return x
			// })

			//Metodo para verificar que este facturada la remision y en base a eso desplegar los botones para xml,pdf y cancelar.
			if (instance.idRemision().idRemision !== undefined) {
				Meteor.call('checkFacturado', instance.idRemision().idRemision, (error, result) => {
					if (error) {
						console.log(error)
					}
					if (result) {
						instance.remisionFacturada(true)
						instance.facturaLinks(result)
					} else {
						instance.remisionFacturada(false)
					}
				})
			}

			let listaServicios = []
			for (x of instance.servicioSucursal()) {
				let servicio = Collections.Servicios.findOne({ _id: x.idServicio })
				if (servicio !== undefined) {
					x.nombre = servicio.nombre
					listaServicios.push(x)
				}
			}

			// let serviciosDeSucursal = Collections.ServiciosSucursal.find({idSucursal: window.localStorage.sucursal}).fetch()
			// let listaServicios = []
			// for (servicio of serviciosDeSucursal) {
			// 	unServicio = Collections.Servicios.find({_id: servicio.idServicio}).fetch()
			// 	listaServicios.push(unServicio[0])
			// }

			instance.serviciosSelect(listaServicios)
		}

	})
	instance.autorun(function () {
		instance.precioNumeral = function () {
			instance.servicioSucursalSelect()
			const precio = instance.prenda().precio * instance.cantidadServicio() * instance.servicioSucursalSelect().porcentajeCobro
			instance.precio(parseFloat(precio.toFixed(2)))
			return numeral(instance.prenda().precio * instance.cantidadServicio() * instance.servicioSucursalSelect().porcentajeCobro).format('$0,0.00')
		}
	})
	instance.fechaEntregaDB = new ReactiveField()
	instance.autorun(function () {
		instance.fechaEntrega = function () {
			if (window.localStorage.remisionAbierta) {
				return instance.remisionAbierta().fechaEntrega
			} else if (window.localStorage.remisionPendiente) {
				const prendasRemision = instance.prendasRemision()
				// const prendasRemision = Collections.PrendasRemision.find(instance.idRemision()).fetch()
				let diaMax = 0,
					dueDate = moment()
				for (let x of prendasRemision) {
					if (x.dias >= diaMax) {
						diaMax = x.dias
					}
				}
				dueDate.add(diaMax, 'days')
				let domingos = 0,
					asuetos = 0,
					i = true
				do {
					let verifierD = false,
						verifierA = false,
						diaSem = moment().day(),
						extraYear = moment(dueDate).year() - moment().year()
					dueDateDif = moment(dueDate).dayOfYear() - moment().dayOfYear() + (extraYear * 365)
					sum = diaSem + dueDateDif,
						newDomingos = Math.floor(sum / 7),
						check = newDomingos - domingos

					if (check == 0) {
						verifierD = true
					}

					domingos = newDomingos
					domingos2 = check
					dueDate.add(domingos2, 'days')
					let newAsuetos = 0
					let asuetosPromise = new Promise(function (resolve, reject) {

						if (instance.asuetos()) {
							resolve();
						}
					});
					asuetosPromise.then(function () {
						for (x of instance.asuetos()) {
							if (moment() <= x.fecha && dueDate >= x.fecha) {
								newAsuetos += 1
							}
						}
					})

					let check2 = newAsuetos - asuetos

					if (check2 == 0) {
						verifierA = true
					}
					asuetos = newAsuetos
					asuetos2 = check2
					dueDate.add(asuetos2, 'days')

					if (verifierA == true && verifierD == true) {
						i = false
					}
				} while (i)
				instance.fechaEntregaDB(dueDate)
				return moment(dueDate).format('YYYY-MM-DD')
			} else {
				return moment().format('YYYY-MM-DD')
			}
		}
	})
	instance.autorun(function () {
		instance.catalyzer2()
		instance.subtotal = () => {
			const prendasRemision = instance.prendasRemision()
			// const prendasRemision = Collections.PrendasRemision.find(instance.idRemision()).fetch()
			let subtotal = 0
			for (let x of prendasRemision) {
				subtotal = subtotal + x.importe
			}
			return parseFloat(subtotal.toFixed(2))
		}
		instance.descuentoPorcentual(((parseFloat(instance.descuento()) / 100) * instance.subtotal()).toFixed(2))
		instance.descuentoTotal((0 - 1) * (0 - instance.descuentoPorcentual() - instance.descuentoContado()))
		instance.total = function () {
			const subtotal = instance.subtotal(),
				cargo = instance.cargo() * (0 - 1),
				descuento = instance.descuentoTotal(),
				redondeo = (-1) * instance.redondeo()
				suma = subtotal - cargo - descuento - redondeo
			// Se hizo negativo cargo porque si no al sumar cargo daba NaN
			return parseFloat(suma.toFixed(2))
		}
	})
	instance.autorun(function () {
		// let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', { _id: window.localStorage.remisionAbierta })
		// if (window.localStorage.remisionAbierta) {
		// 	let fechaCreacion = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).createdAt,
		// 		today = new Date();
		// 	if (fechaCreacion.getDate() === today.getDate() && fechaCreacion.getMonth() === today.getMonth()) {
		// 		instance.editLock(false)
		// 	} else {
		// 		instance.editLock(true)
		// 	}
		// 	$(document).keydown(function (e) {

		// 		// HOT KEY DEVOLUCION
		// 		if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta) {
		// 			let remAbierta = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).idSucursal
		// 			if (remAbierta == window.localStorage.sucursal) {
		// 				let entregado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).entregado,
		// 					facturado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).facturado,
		// 					adeudo = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).adeudo,
		// 					total = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).total,
		// 					pagosRemision = Collections.Pagos.find({ idRemision: window.localStorage.remisionAbierta }).fetch()
		// 				// pagosCortados = pagosRemision.map( (x) => {
		// 				// 	if (x.corteDeCaja==true) {
		// 				// 		return x
		// 				// 	}
		// 				// })
		// 				let pagoConCorte = Collections.Pagos.findOne({ idRemision: window.localStorage.remisionAbierta, corteDeCaja: true })
		// 				if (entregado == false && facturado == undefined && pagosRemision.length >= 1 && pagoConCorte == undefined) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							$('#devolucionModal').openModal();
		// 							$('#devolucionPassword').focus();
		// 							e.preventDefault()
		// 						}
		// 					}
		// 				} else if (pagoConCorte != undefined) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							//Materialize.toast('Existe un corte de caja con el pago que desea cancelar', 3000, 'red')
		// 							Session.set('corteCajaNoCancel', true)
		// 						}
		// 					}
		// 				}
		// 				else if (adeudo == total) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							// Materialize.toast('No existen pagos todavía.', 3000, 'red')
		// 							Session.set('toastRemPagos', true)
		// 						}
		// 					}
		// 				}
		// 			} else if (e.altKey) {
		// 				e.preventDefault()
		// 				if (e.keyCode == 68) {
		// 					// Materialize.toast('Solo se pueden hacer devoluciones en la sucursal que se creó la remisión.', 4000, 'red')
		// 					Session.set('toastRemSucursal', true)
		// 				}
		// 			}
		// 		}
		// 	});
		// }
	})
	//autorun unido
	instance.autorun(function () {
		// let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', { _id: window.localStorage.remisionAbierta })
		// if (remisionesSub.ready()) {
		// 	$(document).keydown(function (e) {

		// 		// HOT KEY DEVOLUCION
		// 		if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta) {
		// 			let remAbierta = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).idSucursal
		// 			if (remAbierta == window.localStorage.sucursal) {
		// 				let entregado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).entregado,
		// 					facturado = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).facturado,
		// 					adeudo = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).adeudo,
		// 					total = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).total,
		// 					pagosRemision = Collections.Pagos.find({ idRemision: window.localStorage.remisionAbierta }).fetch()
		// 				// pagosCortados = pagosRemision.map( (x) => {
		// 				// 	if (x.corteDeCaja==true) {
		// 				// 		return x
		// 				// 	}
		// 				// })
		// 				let pagoConCorte = Collections.Pagos.findOne({ idRemision: window.localStorage.remisionAbierta, corteDeCaja: true })
		// 				if (entregado == false && facturado == undefined && pagosRemision.length >= 1 && pagoConCorte == undefined) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							$('#devolucionModal').openModal();
		// 							$('#devolucionPassword').focus();
		// 							e.preventDefault()
		// 						}
		// 					}
		// 				} else if (pagoConCorte != undefined) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							//Materialize.toast('Existe un corte de caja con el pago que desea cancelar', 3000, 'red')
		// 							Session.set('corteCajaNoCancel', true)
		// 						}
		// 					}
		// 				}
		// 				else if (adeudo == total) {
		// 					if (e.altKey) {
		// 						if (e.keyCode == 68) {
		// 							// Materialize.toast('No existen pagos todavía.', 3000, 'red')
		// 							Session.set('toastRemPagos', true)
		// 						}
		// 					}
		// 				}
		// 			} else if (e.altKey) {
		// 				e.preventDefault()
		// 				if (e.keyCode == 68) {
		// 					// Materialize.toast('Solo se pueden hacer devoluciones en la sucursal que se creó la remisión.', 4000, 'red')
		// 					Session.set('toastRemSucursal', true)
		// 				}
		// 			}
		// 		}
		// 	});
		// }
	})
	//PRUEBAS PARA NAVEGACION CON TECLADO
	function startupRow(modalId, tableId) {
		setTimeout(function () {	//timer necesario para que arranque correctamente
			if (($('#' + modalId).is(':visible'))) {
				var table = $('#' + tableId).DataTable();
				//Si encuentra algun renglon previamente seleccionado, le retira la clase selected
				for (var i = 0; i < table.rows().data().length; i++) {
					if (table.row(i).node().classList[1] == 'selected') {
						table.row(i).node().classList.toggle("selected")
					}
				}
				//inicializa la tabla con el primer renglon seleccionado
				if (table.row(0).node() !== null) {
					table.row(0).node().classList.toggle("selected")
				}
			}
		}, 150);
	}

	function upNdown(direction, tableId) {
		var indexRenglon;
		let dt = $('#' + tableId).DataTable();
		let rowsLength = dt.rows().data().length
		//buscar index seleccionado
		for (var i = 0; i < rowsLength; i++) {
			if (dt.row(i).node().classList[1] == 'selected') {
				indexRenglon = i
			}
		}
		if (indexRenglon !== undefined) {
			if (direction === "up") {
				if (dt.row(0).node().classList[1] == undefined) {
					//si el index actual no es el primero, remover la clase selected y restarle una unidad para subir un nivel
					dt.row(indexRenglon).node().classList.toggle('selected')
					indexRenglon--
					//volver a agregar la clase selected al index superior
					dt.row(indexRenglon).node().classList.toggle('selected')
				}
			}

			if (direction === "down") {
				if (dt.row(rowsLength - 1).node().classList[1] == undefined) {
					//si el index actual no es el ultimo, remover la clase selected y sumarle una unidad para bajar un nivel
					dt.row(indexRenglon).node().classList.toggle('selected')
					indexRenglon++
					//volver a agregar la clase selected al index superior
					dt.row(indexRenglon).node().classList.toggle('selected')
				}
			}
		}
	}

	async function selectPrenda() {
		let dt = $('#tablebuscarPrendas').DataTable();
		let indexSelected;
		for (var i = 0; i < dt.rows().data().length; i++) {
			if (dt.row(i).node().classList[1] == 'selected') {
				indexSelected = i
			}
		}
		if (indexSelected !== undefined) {
			if (dt.row(0).node() !== null) {
				let idPrendaSuc = dt.row(indexSelected).data()._id
				instance.idPrenda({ _id: idPrendaSuc })
				const prenda = await callMethod('getPrendasSucursalByPrenda', idPrendaSuc)
				instance.prenda(prenda)
				// instance.prenda(Collections.PrendasSucursal.findOne(instance.idPrenda()))
				const prendaGlobal = await callMethod('getPrendasById', instance.prenda().idPrenda)
				// const prendaGlobal = Collections.Prendas.findOne({ _id: instance.prenda().idPrenda })
				instance.prenda().clave = prendaGlobal.clave
				instance.prenda().nombre = prendaGlobal.nombre
				document.querySelector('.js-cantidad-servicio').value = 1
				instance.cantidadServicio(1)
				instance.piezas(instance.prenda().cantidad * instance.cantidadServicio())
				document.querySelector('.js-remision-importe').value = (instance.prenda().precio * instance.cantidadServicio() * instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
				Meteor.defer(() => {
					$('#buscarPrendaModal').closeModal({})
					$('.js-cantidad-servicio').focus()
				})
			}
		}
	}

	function selectCliente() {
		let dt = $('#tablebuscarClientes').DataTable();
		let indexSelected;
		for (var i = 0; i < dt.rows().data().length; i++) {
			if (dt.row(i).node().classList[1] == 'selected') {
				indexSelected = i
			}
		}
		if (indexSelected !== undefined) {
			if (dt.row(0).node() !== null) {	//si la tabla tiene elementos
				let idC = dt.row(indexSelected).data()._id
				instance.idCliente({ _id: idC })
				instance.remPendientes({
					idCliente: instance.idCliente()._id,
					$or:
						[
							{ entregado: false },
							{ estado: 1 }
						]
				})
				$('#buscarClienteModal').closeModal({})
				//revisar si es necesario
				// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
				instance.notaCliente(instance.clienteSeleccionado().nota)
				instance.catalyzer(1)
				$('#notasClienteModal').openModal(instance.dismissFalse)
				$('.js-notas-cliente-editar').focus()
			}
		}
	}

	function selectRemPendiente() {
		let dt = $('#tableRemisionClientePShort').DataTable();
		let indexSelected;
		for (var i = 0; i < dt.rows().data().length; i++) {
			if (dt.row(i).node().classList[1] == 'selected') {
				indexSelected = i
			}
		}
		if (indexSelected !== undefined) {
			if (dt.row(0).node() !== null) {
				let rId = dt.row(indexSelected).data()._id
				window.localStorage.remisionAbierta = rId
				instance.catalyzer(2)
				$('#pendientesClienteModal').closeModal()
			}
		}
	}
	//END PRUEBAS
	instance.hotkeys = function (e) {
		// HOT KEY TERMINAR
		if (e.altKey) {
			if (e.keyCode == 84) {
				if (window.localStorage.remisionPendiente != undefined && window.localStorage.remisionAbierta == undefined) {
					$(".js-terminar-remision").click();
				}
			}
		}

		// HOTKEY BAJAR PRENDA
		if (e.altKey) {
			if (e.keyCode == 66) {
				if (window.localStorage.remisionPendiente != undefined && window.localStorage.remisionAbierta == undefined) {
					if ($('.js-cantidad-servicio').val() < 1 && $('.js-remision-importe').val() <= 0) {
						Materialize.toast('La cantidad debe ser mayor a 0', 3000, 'red')
					} else {
						$(".js-prendaRemision-bajar").click();
						document.getElementById("botonBajar").classList.remove('btnBajar');
						$('.js-select-grupo').focus()
					}
				}
			}
		}

		// HOTKEY IMPRIMIR
		if (e.altKey) {
			if (e.keyCode == 73) {
				if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta != undefined) {
					$(".resumen-boton-imprimir").click();
				}
			}
		}

		// HOT KEY CANCELAR
		if (e.altKey) {
			if (e.keyCode == 67) {
				$(".js-cancelar-remision").click();
			}
		}

		// HOTKEY ABONAR
		if (e.altKey) {
			if (e.keyCode == 65) {
				if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta != undefined) {
					$(".js-abonar-remision").click();
				}
			}
		}

		// HOTKEY EDITAR
		if (e.altKey) {
			if (e.keyCode == 77) {
				if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta != undefined) {
					$(".js-edit-remision").click();
				}
			}
		}

		// HOTKEY FACTURAR
		if (e.altKey) {
			if (e.keyCode == 70) {
				if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta != undefined) {
					$(".js-facturar-remision").click();
				}
			}
		}

		// HOTKEY ENTREGAR
		if (e.altKey) {
			if (e.keyCode == 69) {
				if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta != undefined) {
					$(".js-entregar-remision").click();
				}
			}
		}
		// HOTKEY GUARDAR
		if (e.altKey) {
			if (e.keyCode == 71) {
				if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta != undefined) {
					$(".js-cerrar-remision").click();
				}
			}
		}

		// 	HOTKEYS MODALES


		if ($('#pendientesClienteModal').is(':visible')) {
			if (e.altKey) {
				e.preventDefault()
				if (e.keyCode == 13) {
					$(".js-pendientes-cliente-accept").click();
				}
			} else {
				if (e.keyCode == 38) {
					e.preventDefault()
					upNdown('up', 'tableRemisionClientePShort')
				}
				if (e.keyCode == 40) {
					e.preventDefault()
					upNdown('down', 'tableRemisionClientePShort')
				}
				if (e.keyCode == 13) {
					e.preventDefault()
					selectRemPendiente()
				}
				if (e.keyCode == 27) {
					$(".js-pendientes-cliente-cancel").click();
				}
			}
		}
		if ($('#buscarClienteModal').is(':visible')) {
			if (e.keyCode == 38) {
				e.preventDefault()
				upNdown('up', 'tablebuscarClientes')
			}
			if (e.keyCode == 40) {
				e.preventDefault()
				upNdown('down', 'tablebuscarClientes')
			}
			if (e.keyCode == 13) {
				e.preventDefault()
				selectCliente()
			}
			if (e.keyCode == 27) {
				$('#buscarClienteModal').closeModal({})
			}
		}
		if ($('#devolucionModal').is(':visible')) {
			if (e.keyCode == 13) {
				e.preventDefault()
			}
			if (e.altKey) {
				e.preventDefault()
				if (e.keyCode == 13) {
					$(".js-devolucion-accept").click();

				}
			} else if (e.keyCode == 27) {
				$('#devolucionModal').closeModal({})
				document.querySelector('.js-devolucion-password').value = ''
			}
		}
		if ($('#buscarPrendaModal').is(':visible')) {
			if (e.keyCode == 38) {
				e.preventDefault()
				upNdown('up', 'tablebuscarPrendas')
			}
			if (e.keyCode == 40) {
				e.preventDefault()
				upNdown('down', 'tablebuscarPrendas')
			}
			if (e.keyCode == 13) {
				e.preventDefault()
				selectPrenda()
			}
		}
		if ($('#abonarRemisionModal').is(':visible')) {
			if (e.altKey) {
				e.preventDefault()
				if (e.keyCode == 13) {
					e.preventDefault()
					$(".js-abono-remision-accept").click();
				}
			}
			else if (e.keyCode == 27) {
				$(".js-abono-remision-cancel").click();
			}
		}
		if ($('#entregarRemisionModal').is(':visible')) {
			if (e.keyCode == 13) {
				$(".js-entregar-remision-accept").click();
			} else if (e.keyCode == 27) {
				$(".js-entregar-remision-cancel").click();
			}
		}
		if ($('#editarRemisionModal').is(':visible')) {
			if (e.keyCode == 13) {
				$(".js-editar-remision-accept").click();
			} else if (e.keyCode == 27) {
				$(".js-editar-remision-cancel").click();
			}
		}
		if ($('#reimpresionModal').is(':visible')) {
			if (e.keyCode == 13) {
				$(".js-reimpresion-accept").click();
			} else if (e.keyCode == 27) {
				$(".js-reimpresion-cancel").click();
			}
		}
		if ($('#cancelarRemisionModal').is(':visible')) {
			if (e.keyCode == 13) {
				e.preventDefault()
				$(".js-cancelar-remision-accept").click();
			} else if (e.keyCode == 27) {
				$(".js-cancelar-remision-cancel").click();
			}
		}

		if ($('#buscarClienteModal').is(':visible') || $('#pendientesClienteModal').is(':visible') || $('#notasClienteModal').is(':visible')) {
			//Si esta abierto los modales de enrada, no ejecutar la navegacion de inicio
		} else {
			if (window.localStorage.remisionAbierta == undefined && window.localStorage.remisionPendiente == undefined) {
				if (e.keyCode == 37) {
					e.preventDefault()
					document.getElementById("btnBuscar").classList.add('btnBajar');
					document.getElementById("btnNuevo").classList.remove('btnBajar');
				} else if (e.keyCode == 39) {
					document.getElementById("btnBuscar").classList.remove('btnBajar');
					document.getElementById("btnNuevo").classList.add('btnBajar');
				}
			}

			if ($("#btnBuscar").hasClass("btnBajar") && e.keyCode == 13) {
				setTimeout(function () {	//timer necesario para que arranque correctamente
					$(".js-buscar-cliente").click();
				}, 250);
			}
			if ($("#btnNuevo").hasClass("btnBajar") && e.keyCode == 13) {
				FlowRouter.go('clientes')
			}
		}
	}

	$(document).on('keydown', (e) => {
		instance.hotkeys(e)
	});

	const searchInputDeb = (e, modalId, tableId) => {
		if (e.originalEvent.keyCode == 37 || e.originalEvent.keyCode == 38 || e.originalEvent.keyCode == 39 || e.originalEvent.keyCode == 40) {
		} else if (e.originalEvent.keycode == 8) {
			startupRow(modalId, tableId);
		} else {
			startupRow(modalId, tableId);
		}
	};
	const debounceSearch = _.debounce(searchInputDeb, 300);

	instance.view.template.__eventMaps[0] = {
		// SELECCION DE CLIENTE Y ACCIONES CORRESPONDIENTES
		'keyup input[aria-controls=tablebuscarClientes]'(e) {
			e.preventDefault()
			debounceSearch(e, 'buscarClienteModal', 'tablebuscarClientes')
		},
		'change select[name=tableRemisionClientePShort_length]'(e) {
			e.preventDefault()
			startupRow('pendientesClienteModal', 'tableRemisionClientePShort');
		},
		'keyup input[aria-controls=tableRemisionClientePShort]'(e) {
			e.preventDefault()
			debounceSearch(e, 'pendientesClienteModal', 'tableRemisionClientePShort')
		},
		'change select[name=tablebuscarPrendas_length]'(e) {
			e.preventDefault()
			startupRow('buscarPrendaModal', 'tablebuscarPrendas');
		},
		'keyup input[aria-controls=tablebuscarPrendas]'(e) {
			e.preventDefault()
			debounceSearch(e, 'buscarPrendaModal', 'tablebuscarPrendas')
		},
		'click .js-nuevo-cliente'(e) {
			e.preventDefault()
			FlowRouter.go('clientes')
		},
		'click .js-buscar-cliente'(e) {
			e.preventDefault()
			$('#buscarClienteModal').openModal(instance.dismissFalse);
			startupRow('buscarClienteModal', 'tablebuscarClientes');
		},
		'click .js-buscar-cliente-cancel'(e) {
			e.preventDefault()
			$('#buscarClienteModal').closeModal({})
		},
		'click .js-seleccionar-cliente': async function(e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idC = context.data.self._id
			// ,data = {
			// 	idCliente: idC,
			// 	numPrendas: 0,
			// 	fechaEntrega: instance.fechaEntrega(),
			// 	total: 0,
			// 	adeudo: 0,
			// 	estado: 0,
			// 	subtotal: 0,
			// 	cargo: 0,
			// 	descuento: 0,
			// 	idSucursal: window.localStorage.sucursal,
			// }
			instance.idCliente({ _id: idC })
			instance.remPendientes({
				idCliente: instance.idCliente()._id,
				$or:
					[
						{ entregado: false },
						{ estado: 1 }
					]
			})
			$('#buscarClienteModal').closeModal({})
			// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
			const cliente = await callMethod('getClientById', idC)
			instance.notaCliente(cliente.nota)
			// instance.notaCliente(instance.clienteSeleccionado().nota)
			instance.catalyzer(1)
			$('#notasClienteModal').openModal(instance.dismissFalse)
			$('.js-notas-cliente-editar').focus()
			// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
			// Meteor.call( 'createRemision', data, function (error,result) {
			// 	if (error) {
			// 		Materialize.toast('Hubo un error al inicializar la remision', 3000, 'red')
			// 	} else {
			// 		window.localStorage.remisionPendiente = result
			// 		instance.idRemision({idRemision:result})
			// 		instance.remisionAbierta(Collections.Remisiones.findOne({_id:result}))
			// 		instance.notaCliente(instance.clienteSeleccionado().nota)
			// 		$('#buscarClienteModal').closeModal({})
			// 		instance.catalyzer(1)
			// 		$('#notasClienteModal').openModal()
			// 	}
			// })
		},
		'click .js-notas-cliente-accept'(e) {
			e.preventDefault()
			const idCliente = instance.idCliente(),
				nuevaNota = document.querySelector('.js-notas-cliente-editar').value,
				data = { $set: { nota: nuevaNota } }
			Meteor.call('updateNotaCliente', idCliente, data, function (e, r) {
				if (e) {
					Materialize.toast('Hubo un error al actualizar los comentarios del cliente', 3000, 'red')
				} else {
					$('#notasClienteModal').closeModal()
					$('#pendientesClienteModal').openModal(instance.dismissFalse)
					startupRow('pendientesClienteModal', 'tableRemisionClientePShort')
				}
			})
		},
		'click .js-notas-cliente-cancel'(e) {
			e.preventDefault()
			instance.idCliente(false)
			$('#notasClienteModal').closeModal(instance.dismissFalse);
			$('#buscarClienteModal').openModal(instance.dismissFalse);
			startupRow('buscarClienteModal', 'tablebuscarClientes')
		},
		'keyup #notasClienteModal'(e) {
			$('.js-notas-cliente-editar').focus()
			e.preventDefault()
			if (e.altKey) {
				$('.js-notas-cliente-editar').blur()
				if (e.which === 13) {
					const idCliente = instance.idCliente(),
						nuevaNota = document.querySelector('.js-notas-cliente-editar').value,
						data = { $set: { nota: nuevaNota } }
					Meteor.call('updateNotaCliente', idCliente, data, function (e, r) {
						if (e) {
							Materialize.toast('Hubo un error al actualizar los comentarios del cliente', 3000, 'red')
						} else {
							$('#notasClienteModal').closeModal()
							$('#pendientesClienteModal').openModal(instance.dismissFalse)
							startupRow('pendientesClienteModal', 'tableRemisionClientePShort')
						}
					})
				}
			}
			else if (e.which === 27) {
				instance.idCliente(false)
				$('#notasClienteModal').closeModal(instance.dismissFalse);
				$('#buscarClienteModal').openModal(instance.dismissFalse);
				startupRow('buscarClienteModal', 'tablebuscarClientes');
			}
		},
		'click .js-detalle-remision'(e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				rId = context.data.self._id
			window.localStorage.remisionAbierta = rId
			instance.catalyzer(2)
			$('#pendientesClienteModal').closeModal()
		},
		'click .js-pendientes-cliente-accept'(e) {
			e.preventDefault()
			const data = {
				idCliente: instance.idCliente()._id,
				numPrendas: 0,
				fechaEntrega: instance.fechaEntrega(),
				total: 0,
				adeudo: 0,
				estado: 0,
				subtotal: 0,
				cargo: 0,
				descuento: 0,
				idSucursal: window.localStorage.sucursal,
			}
			// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
			Meteor.call('createRemision', data, async function (error, result) {
				if (error) {
					Materialize.toast('Hubo un error al inicializar la remisión', 3000, 'red')
				} else {
					window.localStorage.remisionPendiente = result
					instance.idRemisionPendiente(result)
					instance.idRemision({ idRemision: result })
					const remisionAbierta = await callMethod('getRemisionById', result)
					instance.remisionAbierta(remisionAbierta)
					instance.remisionAbierta(Collections.Remisiones.findOne({ _id: result }))
					instance.catalyzer(1)
					$('#pendientesClienteModal').closeModal()
				}
			})
			$('.js-select-grupo').focus()
		},
		'click .js-pendientes-cliente-cancel'(e) {
			e.preventDefault()
			instance.idCliente(false)
			$('#pendientesClienteModal').closeModal(instance.dismissFalse);
			$('#buscarClienteModal').openModal(instance.dismissFalse);
			startupRow('buscarClienteModal', 'tablebuscarClientes')
		},
		// SELECCION DE GRUPO Y PRENDA
		'keyup .js-select-grupo': async function(e) {
			e.preventDefault()
			const siglasCat = $('.js-select-grupo').val().toUpperCase()
			if (siglasCat.length != 0) {
				if (e.which === 13) {
					const cat = await callMethod('getCategoriasBySiglas', siglasCat)
					// const cat = Collections.Categorias.findOne({ sigla: siglasCat })
					if (cat) {
						instance.idCat({
							idCategoria: cat._id,
							idSucursal: window.localStorage.sucursal
						})
						const categoriaById = await callMethod('getCategoriasById', cat._id)
						// instance.categoria(Collections.Categorias.findOne({ _id: cat._id }))
						instance.categoria(categoriaById)
						$('#buscarPrendaModal').openModal({});
						startupRow('buscarPrendaModal', 'tablebuscarPrendas')
					} else {
						Materialize.toast('Las siglas no coinciden con alguna categoría existente.', 3000, 'red')
					}
				}
			} else {

			}
		},
		'click .js-buscar-prenda-cancel'(e) {
			e.preventDefault()
			$('#buscarPrendaModal').closeModal({})
			instance.modalPrendaAbierto(false)
		},
		'click .js-seleccionar-prenda': async function(e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idP = context.data.self._id
			instance.idPrenda({ _id: idP })
			const prendaSucursal = await callMethod('getPrendasSucursalByPrenda', idP)
			instance.prenda(prendaSucursal)
			// instance.prenda(Collections.PrendasSucursal.findOne(instance.idPrenda()))
			const prendaGlobal = await callMethod('getPrendasById', instance.prenda().idPrenda)
			// const prendaGlobal = Collections.Prendas.findOne({ _id: instance.prenda().idPrenda })
			instance.prenda().clave = prendaGlobal.clave
			instance.prenda().nombre = prendaGlobal.nombre
			document.querySelector('.js-cantidad-servicio').value = 1
			instance.cantidadServicio(1)
			instance.piezas(instance.prenda().cantidad * instance.cantidadServicio())
			// instance.piezasTotales(instance.piezasTotales() + instance.piezas())
			let idSer = document.querySelector('.js-servicio-select').value
			const servicioSucursal = await callMethod('getServicioSucursalByServicioAndSucursal', idSer, window.localStorage.sucursal)
			instance.servicioSucursalSelect(servicioSucursal)
			// instance.servicioSucursalSelect(Collections.ServiciosSucursal.findOne({ idSucursal: window.localStorage.sucursal, idServicio: idSer }))
			document.querySelector('.js-remision-importe').value = (instance.prenda().precio * instance.cantidadServicio() * instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
			// $('.js-remision-importe').set(instance.prenda().precio*instance.cantidadServicio())
			$('#buscarPrendaModal').closeModal({})
			$('.js-cantidad-servicio').focus()
		},
		// DEFINICION DE CANTIDAD DE PRENDAS
		'keyup .js-cantidad-servicio': async function(e) {
			e.preventDefault()
			instance.cantidadServicio(document.querySelector('.js-cantidad-servicio').value)
			instance.piezas(instance.prenda().cantidad * instance.cantidadServicio())
			let idSer = document.querySelector('.js-servicio-select').value
			const servicioSucursal = await callMethod('getServicioSucursalByServicioAndSucursal', idSer, window.localStorage.sucursal)
			instance.servicioSucursalSelect(servicioSucursal)
			// instance.servicioSucursalSelect(Collections.ServiciosSucursal.findOne({ idSucursal: window.localStorage.sucursal, idServicio: idSer }))
			document.querySelector('.js-remision-importe').value = (instance.prenda().precio * instance.cantidadServicio() * instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
			// $('.js-remision-importe').set(instance.prenda().precio*instance.cantidadServicio())
			//////// Bloquear el signo positivo, negativo y el punto
			document.querySelector('.js-cantidad-servicio').onkeypress = function (evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;

				if (charCode == 43 || charCode == 45 || charCode == 46) {
					return false
				}
				if (charCode == 13) {
					$('.js-remision-importe').focus()
				}
			}
			///////// END
			let number = $(".js-cantidad-servicio").val()
			let posMenos = number.search("-");
			if (posMenos == 0) {
				$(".js-cantidad-servicio").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			}
		},
		'keyup .js-remision-importe'(e) {
			e.preventDefault()
			//////// Bloquear el signo positvo y negativo
			document.querySelector('.js-remision-importe').onkeypress = function (evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;

				if (charCode == 43 || charCode == 45) {
					return false
				}
				if (charCode == 13) {
					$('.js-remision-notas').focus()
				}
			}
			///////// END
			let number = $(".js-remision-importe").val()
			let posMenos = number.search("-");
			if (posMenos == 0) {
				$(".js-remision-importe").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			}
		},
		'keyup .js-remision-notas'(e) {
			e.preventDefault()
			//////// Bloquear el signo positvo y negativo
			document.querySelector('.js-remision-notas').onkeypress = function (evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;
				if (charCode == 13) {
					$('.js-remision-notas').blur();
					document.getElementById("botonBajar").classList.add('btnBajar');
				}
			}
		},
		'keyup .js-cargo-remision'(e) {
			e.preventDefault()
			//////// Bloquear el signo negativo y positivo
			document.querySelector('.js-cargo-remision').onkeypress = function (evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;

				if (charCode == 43 || charCode == 45) {
					return false
				}
			}
			///////// END
			let number = $(".js-cargo-remision").val()
			let posMenos = number.search("-");
			if (posMenos == 0) {
				$(".js-cargo-remision").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			}
		},
		'keyup .js-descuento-remision'(e) {
			e.preventDefault()
			//////// Bloquear el signo negativo y positivo
			document.querySelector('.js-descuento-remision').onkeypress = function (evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;

				if (charCode == 43 || charCode == 45) {
					return false
				}
			}
			///////// END
			let number = $(".js-descuento-remision").val()
			let posMenos = number.search("-");
			if (posMenos == 0) {
				$(".js-descuento-remision").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			}
		},
		'keyup .js-descuentoPorcentual-remision'(e) {
			e.preventDefault()
			//////// Bloquear el signo negativo y positivo
			document.querySelector('.js-descuentoPorcentual-remision').onkeypress = function (evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;

				if (charCode == 43 || charCode == 45) {
					return false
				}
			}
			///////// END
			let number = $(".js-descuentoPorcentual-remision").val()
			let posMenos = number.search("-");
			if (posMenos == 0) {
				$(".js-descuentoPorcentual-remision").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			}
		},
		'keyup .js-abono-remision'(e) {
			e.preventDefault()
			//////// Bloquear el signo negativo y positivo
			document.querySelector('.js-abono-remision').onkeypress = function (evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;

				if (charCode == 43 || charCode == 45) {
					return false
				}
			}
			///////// END
			let number = $(".js-abono-remision").val()
			let posMenos = number.search("-");
			if (posMenos == 0) {
				$(".js-abono-remision").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			}
		},
		'change .js-remision-importe'(e) {
			e.preventDefault()
			let number = $(".js-remision-importe").val()
			let posMenos = number.search("-");

			if (posMenos == 0) {
				$(".js-remision-importe").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			} else {
				let importedFix = parseFloat($(".js-remision-importe").val()).toFixed(2)
				switch (importedFix) {
					case "Nan":
						$(".js-remision-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					case undefined:
						$(".js-remision-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					default:
						$(".js-remision-importe").val(parseFloat($(".js-remision-importe").val()).toFixed(2))
				}
			}
		},
		'change .js-cargo-remision'(e) {
			e.preventDefault()
			let number = $(".js-cargo-remision").val()
			let posMenos = number.search("-");

			if (posMenos == 0) {
				$(".js-cargo-remision").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			} else {
				let importedFix = parseFloat($(".js-cargo-remision").val()).toFixed(2)
				switch (importedFix) {
					case "Nan":
						$(".js-cargo-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					case undefined:
						$(".js-cargo-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					default:
						$(".js-cargo-importe").val(parseFloat($(".js-cargo-importe").val()).toFixed(2))
				}
			}
		},
		'change .js-descuento-remision'(e) {
			e.preventDefault()
			let number = $(".js-descuento-remision").val()
			let posMenos = number.search("-");

			if (posMenos == 0) {
				$(".js-descuento-remision").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			} else {
				let importedFix = parseFloat($(".js-descuento-remision").val()).toFixed(2)
				switch (importedFix) {
					case "Nan":
						$(".js-descuento-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					case undefined:
						$(".js-descuento-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					default:
						$(".js-descuento-importe").val(parseFloat($(".js-descuento-importe").val()).toFixed(2))
				}
			}
		},
		'change .js-descuentoPorcentual-remision'(e) {
			e.preventDefault()
			let number = $(".js-descuentoPorcentual-remision").val()
			let posMenos = number.search("-");

			if (posMenos == 0) {
				$(".js-descuentoPorcentual-remision").val("")
				Materialize.toast('Favor de no utilizar los signos - o +', 3000, 'red')
			} else {
				let importedFix = parseFloat($(".js-descuentoPorcentual-remision").val()).toFixed(2)
				switch (importedFix) {
					case "Nan":
						$(".js-descuentoPorcentual-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					case undefined:
						$(".js-descuentoPorcentual-importe").val("")
						Materialize.toast('Favor de escribir un número en importe', 3000, 'red')
						break;
					default:
						$(".js-descuentoPorcentual-importe").val(parseFloat($(".js-descuentoPorcentual-importe").val()).toFixed(2))
				}
			}
		},
		// SELECCION DE SERVICIO
		'change .js-servicio-select': async function(e) {
			e.preventDefault()
			let idSer = document.querySelector('.js-servicio-select').value
			const servicioSucursal = await callMethod('getServicioSucursalByServicioAndSucursal', idSer, window.localStorage.sucursal)
			instance.servicioSucursalSelect(servicioSucursal)
			// instance.servicioSucursalSelect(Collections.ServiciosSucursal.findOne({ idSucursal: window.localStorage.sucursal, idServicio: idSer }))
			document.querySelector('.js-remision-importe').value = (instance.prenda().precio * instance.cantidadServicio() * instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
		},
		// BAJAR, ELIMINAR Y EDITAR RENGLON (PRENDA/SERVICIO)
		'click .js-prendaRemision-bajar': async function(e) {
			e.preventDefault()
			if ($('.js-cantidad-servicio').val() < 1 && $('.js-remision-importe').val() <= 0) {
				Materialize.toast('La cantidad debe ser mayor a 0', 3000, 'red')
			} else {
				if (instance.prenda().nombre != "Seleccionar Prenda" && document.querySelector('.js-servicio-select').value != "") {
					const idSerSuc = document.querySelector('.js-servicio-select').value
					const servicioSucursal = await callMethod('getServicioSucursalByServicio', idSerSuc)
					// const servicioSucursal = Collections.ServiciosSucursal.findOne({ idServicio: idSerSuc })
					const data = {
							idRemision: instance.idRemision().idRemision,
							idPrenda: instance.prenda().idPrenda,
							idPrendaSucursal: instance.prenda()._id,
							idServicio: servicioSucursal.idServicio,
							idServicioSucursal: idSerSuc,
							dias: servicioSucursal.dias,
							cantidad: parseInt(document.querySelector('.js-cantidad-servicio').value),
							precio: instance.precio(),
							importe: parseFloat(document.querySelector('.js-remision-importe').value),
							piezas: instance.piezas(),
							notas: document.querySelector('.js-remision-notas').value,
						}
					if (instance.idPrendaRemision()) {
						const uData = { $set: data }
						Meteor.call('updatePrendaRemision', instance.idPrendaRemision(), uData, async function (error, result) {
							if (error) {
								Materialize.toast('Hubo un error al actualizar el servicio', 3000, 'red')
							} else {
								// instance.piezas(instance.prenda().cantidad*instance.cantidadServicio())
								// instance.piezasTotales(instance.piezasTotales() + instance.piezas())
								let Call = await callMethod('getPrendasRemisionByRemision', window.localStorage.remisionPendiente)
								// let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionPendiente }).fetch()
								let contadorPiezas = 0
								for (let rem of Call) {
									contadorPiezas += rem.piezas
								}
								instance.piezasTotales(contadorPiezas)
								document.querySelector('.js-select-grupo').value = ''
								document.querySelector('.js-cantidad-servicio').value = ''
								document.querySelector('.js-remision-importe').value = ''
								document.querySelector('.js-remision-notas').value = ''
								instance.categoria({ nombre: "Seleccionar Grupo" })
								instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
								instance.piezas(0)
								instance.idPrendaRemision(false)
								const data2 = {
									$set: {
										numPrendas: instance.numPrendas(),
										fechaEntrega: instance.fechaEntrega(),
									}
								}
								Meteor.call('updateRemision', { _id: instance.remisionAbierta()._id }, data2, function (e, r) {
									if (e) {
										Materialize.toast('Hubo un error actualizando la remisión', 3000, 'red')
									} else {
										let Call = instance.prendasRemision()
										// let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionPendiente }).fetch()
										let contadorPiezas = 0
										for (let rem of Call) {
											contadorPiezas += rem.piezas
										}
										instance.piezasTotales(contadorPiezas)
										const a = instance.catalyzer2()
										instance.catalyzer2(a + 1)
									}
								})
								const idRemisionAbierta = instance.idRemisionAbierta()
								const idRemisionPendiente = instance.idRemisionPendiente()
								const prendasRemision = await callMethod('getPrendasRemision', idRemisionAbierta, idRemisionPendiente)
								instance.prendasRemision(prendasRemision)
							}
						})
					} else {
						if (instance.numPrendas() >= instance.sucursal().maxRenglones) {
							Materialize.toast('Ha alcanzado el máximo de prendas permitidas por remisión', 3000, 'red')
						} else {
							Meteor.call('createPrendaRemision', data, async function (error, result) {
								if (error) {
									Materialize.toast('Hubo un error al agregar el servicio', 3000, 'red')
								} else {
									// let Call = instance.prendasRemision()
									let Call = await callMethod('getPrendasRemisionByRemision', window.localStorage.remisionPendiente)
									// let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionPendiente }).fetch()
									let contadorPiezas = 0
									for (let rem of Call) {
										contadorPiezas += rem.piezas
									}
									instance.piezasTotales(contadorPiezas)
									document.querySelector('.js-select-grupo').value = ''
									document.querySelector('.js-cantidad-servicio').value = ''
									document.querySelector('.js-remision-importe').value = ''
									document.querySelector('.js-remision-notas').value = ''
									instance.categoria({ nombre: "Seleccionar Grupo" })
									instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
									instance.piezas(0)
									const numPrendas = instance.numPrendas() + 1
									instance.numPrendas(numPrendas)
									instance.fechaEntrega()
									Meteor.defer(async () => {
										const data = {
											$set: {
												numPrendas: instance.numPrendas(),
												fechaEntrega: instance.fechaEntrega(),
											}
										}
										Meteor.call('updateRemision', { _id: instance.remisionAbierta()._id }, data, async function (e, r) {
											if (e) {
												Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
											} else {
												// let Call = instance.prendasRemision()
												let Call = await callMethod('getPrendasRemisionByRemision', window.localStorage.remisionPendiente)
												// let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionPendiente }).fetch()
												let contadorPiezas = 0
												for (let rem of Call) {
													contadorPiezas += rem.piezas
												}
												instance.piezasTotales(contadorPiezas)
												const a = instance.catalyzer2()
												instance.catalyzer2(a + 1)
											}
										})
										const idRemisionAbierta = instance.idRemisionAbierta()
										const idRemisionPendiente = instance.idRemisionPendiente()
										const prendasRemision = await callMethod('getPrendasRemision', idRemisionAbierta, idRemisionPendiente)
										instance.prendasRemision(prendasRemision)
									})
								}
							})
						}
					}
				} else {
					Materialize.toast('Favor de seleccionar prenda y proceso.', 3000, 'red')
				}
			}
		},
		'click .js-eliminar-prendaRemision': async function(e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idPR = { _id: context.data.self._id }
			if (instance.idPrendaRemision()._id == idPR._id) {
				Materialize.toast('Favor de bajar la prenda antes de eliminar', 3000, 'red')
			} else {
				Meteor.call('deletePrendaRemision', idPR, async function (e, r) {
					if (e) {
						Materialize.toast('Hubo un error al eliminar la prenda', 3000, 'red')
					} else {
						let Call = instance.prendasRemision()
						// let Call = Collections.PrendasRemision.find({ idRemision: window.localStorage.remisionPendiente }).fetch()
						let contadorPiezas = 0
						for (let rem of Call) {
							contadorPiezas += rem.piezas
						}
						instance.piezasTotales(contadorPiezas)
						const numPrendas = instance.numPrendas() - 1
						instance.numPrendas(numPrendas)
						const data = {
							$set: {
								numPrendas: instance.numPrendas(),
								fechaEntrega: instance.fechaEntrega(),
								// total: instance.total(),
							}
						}
						Meteor.call('updateRemision', { _id: instance.remisionAbierta()._id }, data, function (e, r) {
							if (e) {
								Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
							}
						})
						const idRemisionAbierta = instance.idRemisionAbierta()
						const idRemisionPendiente = instance.idRemisionPendiente()
						const prendasRemision = await callMethod('getPrendasRemision', idRemisionAbierta, idRemisionPendiente)
						instance.prendasRemision(prendasRemision)
					}
				})
			}
		},
		'click .js-editar-prendaRemision': async function (e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idPR = { _id: context.data.self._id }
			instance.idPrendaRemision(idPR)
			const result = await callMethod('remisionEditar', idPR._id)
			const prendaRemision = result.prendaRemision
			// const prendaRemision = Collections.PrendasRemision.findOne(idPR)
			const prendaGlobal = result.prendaGlobal
			// const prendaGlobal = Collections.Prendas.findOne(prendaRemision.idPrenda)
			instance.prenda(result.prendaSucursal)
			// instance.prenda(Collections.PrendasSucursal.findOne({ _id: prendaRemision.idPrendaSucursal }))
			instance.prenda().clave = prendaGlobal.clave
			instance.prenda().nombre = prendaGlobal.nombre
			instance.categoria(result.categoria)
			// instance.categoria(Collections.Categorias.findOne(instance.prenda().idCategoria))
			instance.piezas(prendaRemision.piezas)
			instance.servicioSucursalSelect(result.servicioSucursal)
			// instance.servicioSucursalSelect(Collections.ServiciosSucursal.findOne({ _id: prendaRemision.idServicioSucursal }))
			document.querySelector('.js-select-grupo').value = instance.categoria().sigla
			document.querySelector('.js-cantidad-servicio').value = prendaRemision.cantidad
			instance.cantidadServicio(document.querySelector('.js-cantidad-servicio').value)
			document.querySelector('.js-remision-importe').value = prendaRemision.importe
			document.querySelector('.js-remision-notas').value = prendaRemision.notas
			document.querySelector('.js-servicio-select').value = prendaRemision.idServicioSucursal
		},
		// CARGOS
		'click .js-cargo-contado'(e) {
			e.preventDefault()
			$('#cargoRemisionModal').openModal({});
			$('.js-cargo-remision').focus()
		},
		'click .js-cargo-remision-cancel'(e) {
			e.preventDefault()
			$('#cargoRemisionModal').closeModal({})
		},
		'click .js-cargo-remision-accept'(e) {
			e.preventDefault()
			let cargo = document.querySelector('.js-cargo-remision').value
			if (document.querySelector('.js-cargo-remision').value == '') {
				cargo = 0
			}
			instance.cargo(parseFloat(cargo))
			$('#cargoRemisionModal').closeModal({})
		},
		'submit .js-cargo-contado-form'(e) {
			e.preventDefault()
			let cargo = document.querySelector('.js-cargo-remision').value
			if (document.querySelector('.js-cargo-remision').value == '') {
				cargo = 0
			}
			instance.cargo(parseFloat(cargo))
			$('#cargoRemisionModal').closeModal({})
		},
		// DESCUENTO DE CONTADO
		'click .js-descuento-contado'(e) {
			e.preventDefault()
			$('#descuentoRemisionModal').openModal({});
			$('.js-descuento-remision').focus()
		},
		'click .js-descuento-remision-cancel'(e) {
			e.preventDefault()
			$('#descuentoRemisionModal').closeModal({})
		},
		'click .js-descuento-remision-accept'(e) {
			e.preventDefault()
			let descuento = (parseFloat(document.querySelector('.js-descuento-remision').value)).toFixed(2)
			if (document.querySelector('.js-descuento-remision').value == '') {
				descuento = 0
			}
			instance.descuentoContado(descuento)
			instance.descuento(0)
			instance.descuentoPorcentual(0)
			$('#descuentoRemisionModal').closeModal({})
		},
		'submit .js-descuento-contado-form'(e) {
			e.preventDefault()
			let descuento = (parseFloat(document.querySelector('.js-descuento-remision').value)).toFixed(2)
			if (document.querySelector('.js-descuento-remision').value == '') {
				descuento = 0
			}
			instance.descuentoContado(descuento)
			instance.descuento(0)
			instance.descuentoPorcentual(0)
			$('#descuentoRemisionModal').closeModal({})
		},
		// DESCUENTO PORCENTUAL
		'click .js-descuento-porcentual'(e) {
			e.preventDefault()
			$('#descuentoPorcentualRemisionModal').openModal({});
			$('.js-descuentoPorcentual-remision').focus()
		},
		'click .js-descuentoPorcentual-remision-cancel'(e) {
			e.preventDefault()
			$('#descuentoPorcentualRemisionModal').closeModal({})
		},
		'click .js-descuentoPorcentual-remision-accept'(e) {
			e.preventDefault()
			let descuento = document.querySelector('.js-descuentoPorcentual-remision').value
			if (document.querySelector('.js-descuentoPorcentual-remision').value == '') {
				descuento = 0
			}
			instance.descuento(descuento)
			instance.descuentoContado(0)
			instance.descuentoPorcentual(((parseFloat(descuento) / 100) * instance.subtotal()).toFixed(2))
			$('#descuentoPorcentualRemisionModal').closeModal({})
		},
		'submit .js-descuento-porcentual-form'(e) {
			e.preventDefault()
			let descuento = document.querySelector('.js-descuentoPorcentual-remision').value
			if (document.querySelector('.js-descuentoPorcentual-remision').value == '') {
				descuento = 0
			}
			instance.descuento(descuento)
			instance.descuentoContado(0)
			instance.descuentoPorcentual(((parseFloat(descuento) / 100) * instance.subtotal()).toFixed(2))
			$('#descuentoPorcentualRemisionModal').closeModal({})
		},
		// CANCELAR LA REMISION
		'click .js-cancelar-remision': async function (e) {
			e.preventDefault()
			const result = await callMethod('getPagosByRemision', window.localStorage.remisionAbierta)
			let pagosRemision = result.length
			// let pagosRemision = Collections.Pagos.find({ idRemision: window.localStorage.remisionAbierta }).fetch().length
			if (window.localStorage.remisionPendiente != undefined && window.localStorage.remisionAbierta == undefined) {
				let estadoP = instance.remisionPendiente().estado
				// let estadoP = Collections.Remisiones.findOne({ _id: window.localStorage.remisionPendiente }).estado
				if (estadoP == 0) {
					instance.cancelarLock(true)
				}
			}

			if (window.localStorage.remisionPendiente == undefined && window.localStorage.remisionAbierta != undefined) {
				let estadoA = instance.remisionAbierta().estado
				// let estadoA = Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }).estado
				if (estadoA == 0) {
					instance.cancelarLock(true)
				}
			}


			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				if (instance.remisionAbierta().entregado === true) {
					// Materialize.toast('La remisión ya se encuentra entragada, ya no es posible cancelarla', 3000, 'red')
					Session.set("entregadoNoCanel", true)
				} else if (pagosRemision != 0) {
					// Materialize.toast('La remisión tiene pago(s), ya no es posible cancelarla', 3000, 'red')
					Session.set("pagadoNoCanel", true)
				}
				else {
					$('#cancelarRemisionModal').openModal()
					$('.js-cancelar-password').focus()
				}
			} else {
				Session.set("noSucNoCancel", true)
				// Materialize.toast('Esta remisión solo puede ser cancelada en la sucursal que se creó.', 4000, 'red')
			}
		},
		'click .js-cancelar-remision-cancel'(e) {
			e.preventDefault()
			$('#cancelarRemisionModal').closeModal()
			if (instance.cancelarLock == false) {
				document.querySelector('.js-cancelar-password').value = ''
			}
		},
		'click .js-cancelar-remision-accept'(e) {
			e.preventDefault()
			if (instance.cancelarLock() == false) {
				let password = document.querySelector("#cancelarPassword").value,
					idRem = instance.remisionAbierta()._id,
					id = { _id: instance.idRemision().idRemision },
					concepto = 'cancelar'

				Meteor.call('verifyPassword', id, password, concepto, function (err, res) {
					if (res) {
						Meteor.call('deleteRemision', { _id: idRem }, function (err, res) {
							if (err) {
								Materialize.toast('Hubo un error al eliminar la remisión', 3000, 'red')
							} else {
								if (window.localStorage.remisionPendiente) {
									window.localStorage.removeItem("remisionPendiente")
								} else if (window.localStorage.remisionAbierta) {
									window.localStorage.removeItem("remisionAbierta")
									instance.remisionCerrada(false)
								}
								instance.idRemision(false)
								instance.remisionAbierta(false)
								instance.idCliente(false)
								instance.numPrendas(0)
								instance.descuento(0)
								instance.cargo(0)
								instance.descuentoTotal(0)
								instance.descuentoContado(0)
								instance.remisionAdeudo(0)
								instance.remisionAbono(0)
								$('#cancelarRemisionModal').closeModal()
								document.querySelector('.js-cancelar-password').value = ''
							}
						})
					} else {
						Materialize.toast('Contraseña incorrecta.', 5000, 'red')
					}
				})
			} else {
				let idRem = instance.remisionAbierta()._id
				Meteor.call('deleteRemision', { _id: idRem }, function (err, res) {
					if (err) {
						Materialize.toast('Hubo un error al eliminar la remisión', 3000, 'red')
					} else {
						if (window.localStorage.remisionPendiente) {
							window.localStorage.removeItem("remisionPendiente")
						} else if (window.localStorage.remisionAbierta) {
							window.localStorage.removeItem("remisionAbierta")
							instance.remisionCerrada(false)
						}
						instance.idRemision(false)
						instance.remisionAbierta(false)
						instance.idCliente(false)
						instance.numPrendas(0)
						instance.descuento(0)
						instance.cargo(0)
						instance.descuentoTotal(0)
						instance.descuentoContado(0)
						instance.remisionAdeudo(0)
						instance.remisionAbono(0)
						$('#cancelarRemisionModal').closeModal()
					}
				})
			}
		},
		// TERMINAR LA REMISION
		'click .js-terminar-remision': async function(e) {
			e.preventDefault()
			//revisar si es necesario
			// instance.remisionAbierta(Collections.Remisiones.findOne({ _id: instance.idRemision().idRemision }))
			// const prendasRemision = await callMethod('getPrendasRemisionByRemision', instance.idRemision().idRemision)
			// const prendasRemision = Collections.PrendasRemision.find(instance.idRemision()).fetch()
			const subtotal = instance.subtotal()
			const total = instance.total()
			const cargo = instance.cargo()
			const descuentoTotal = instance.descuentoTotal()
			const idCliente = instance.idCliente() ? instance.idCliente() : { _id: '' }
			const idSucursal = window.localStorage.sucursal ? window.localStorage.sucursal : ''
			const fechaEntrega = document.querySelector(".js-fechaEntrega-remision").value

			console.log('click terminar')

            try{
                const terminarRemision = await callMethod('terminarRemision', instance.idRemision().idRemision, 
                    idCliente._id, idSucursal, fechaEntrega, subtotal, total, cargo, descuentoTotal)

                console.log(terminarRemision)
                if(terminarRemision && terminarRemision.result){
                    Materialize.toast('Remisión finalizada exitosamente', 2000, 'green')
                    instance.descuento(0)
                    instance.descuentoTotal(0)
                    instance.descuentoContado(0)
                    instance.descuentoPorcentual(0)
                    window.localStorage.remisionAbierta = window.localStorage.remisionPendiente
                    window.localStorage.removeItem("remisionPendiente")
                    instance.idRemisionAbierta('')
                    instance.remisionCerrada(true)
                    instance.cancelarLock(false)
                    instance.editLock(false)
                    //revisar si es necesario
                    // instance.remisionAbierta(Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }))
                    instance.catalyzer(2)
                    instance.catalyzer2(2)
                    location.reload()
                }else if(terminarRemision && !terminarRemision.result){
                    Materialize.toast(terminarRemision.error, 3000, 'red')
                }else{
                    Materialize.toast('Error inesperado', 3000, 'red')
                }
            } catch (error) {
                // console.log('this is an error', error)
                Materialize.toast(error.message, 3000, 'red')
            }
			

			// if (prendasRemision.length == 0) {
			// 	Materialize.toast('No se pueden terminar remisiones sin servicios asignados', 3000, 'red')
			// } else {
			// 	let trues = 0,
			// 		falses = 0
			// 	for (let x of prendasRemision) {
			// 		const servicio = Collections.Servicios.findOne({ _id: x.idServicio })
			// 		if (servicio.etiquetaRoja) {
			// 			trues += 1
			// 		} else {
			// 			falses += 1
			// 		}
			// 	}
			// 	if (trues == prendasRemision.length || falses == prendasRemision.length) {
			// 		let dia = {}
			// 		if (trues == 0) {
			// 			const hoy = new Date(),
			// 				day = hoy.getDay()
			// 			dia = Collections.Dias.findOne({ dia: day })
			// 		} else {
			// 			dia = Collections.Dias.findOne({ dia: 0 })
			// 		}
			// 		const idEtiqueta = instance.sucursal().etiquetas[`${dia._id}`],
			// 			etiqueta = Collections.Etiquetas.findOne({ _id: idEtiqueta }),
			// 			numPrendasIndex = instance.remisionAbierta().numPrendas - 1
			// 		if (idEtiqueta != undefined) {
			// 			let adeudoNuevo, estadoNuevo, entregadoNuevo, folioNuevo, consecutivoSucursal, numeroConsecutivoNuevo, idEtiquetaNueva,
			// 				newConsecutivoArray = etiqueta.numerosConsecutivos
			// 			if (instance.remisionAbierta().estado === 1 || instance.remisionAbierta().estado === 2) {
			// 				// REMISIÓN EN EDICIÓN
			// 				const adeudoViejo = instance.remisionAbierta().adeudo * (0 - 1)
			// 				adeudoNuevo = instance.total() - adeudoViejo - instance.remisionAbierta().total
			// 				entregadoNuevo = instance.remisionAbierta().entregado
			// 				folioNuevo = instance.remisionAbierta().folio
			// 				consecutivoSucursal = { $set: { consecutivo: instance.sucursal().consecutivo } }
			// 				numeroConsecutivoNuevo = instance.remisionAbierta().numeroConsecutivo
			// 				idEtiquetaNueva = instance.remisionAbierta().idEtiqueta
			// 				if (adeudoNuevo == 0) {
			// 					estadoNuevo = 2
			// 				} else {
			// 					estadoNuevo = 1
			// 				}
			// 			} else {
			// 				// REMISIÓN NUEVA
			// 				const siglasFolio = instance.sucursal().siglas,
			// 					consecutivoFolio = instance.sucursal().consecutivo
			// 				adeudoNuevo = instance.total()
			// 				estadoNuevo = 1
			// 				entregadoNuevo = false
			// 				folioNuevo = siglasFolio + consecutivoFolio
			// 				consecutivoSucursal = { $set: { consecutivo: consecutivoFolio + 1 } }
			// 				numeroConsecutivoNuevo = instance.remisionAbierta().numPrendas + "-" + numeral(etiqueta.numerosConsecutivos[numPrendasIndex]).format('000')
			// 				idEtiquetaNueva = idEtiqueta
			// 				if (newConsecutivoArray[numPrendasIndex] >= 999) {
			// 					newConsecutivoArray[numPrendasIndex] = 1
			// 				} else {
			// 					newConsecutivoArray[numPrendasIndex] += 1
			// 				}
			// 			}
			// 			if (adeudoNuevo >= 0) {
			// 				const data = {
			// 					$set: {
			// 						total: instance.total(),
			// 						adeudo: adeudoNuevo,
			// 						subtotal: instance.subtotal(),
			// 						cargo: instance.cargo(),
			// 						descuento: instance.descuentoTotal(),
			// 						fechaEntrega: document.querySelector(".js-fechaEntrega-remision").value,
			// 						idEtiqueta: idEtiquetaNueva,
			// 						numeroConsecutivo: numeroConsecutivoNuevo,
			// 						folio: folioNuevo,
			// 						entregado: entregadoNuevo,
			// 						estado: estadoNuevo,
			// 						idSucursal: window.localStorage.sucursal,
			// 						fechaCreacion: moment().format('YYYY/MM/DD'),
			// 					}
			// 				}
			// 				const consecutivoEtiqueta = { $set: { numerosConsecutivos: newConsecutivoArray } }
			// 				Meteor.call('updateEtiqueta', { _id: idEtiqueta }, consecutivoEtiqueta, function (e, r) {
			// 					if (e) {
			// 						Materialize.toast('Hubo un error actualizando consecutivo de etiqueta', 4000, 'red')
			// 					} else {
			// 						Meteor.call('updateSucursal', { _id: instance.sucursal()._id }, consecutivoSucursal, function (err, res) {
			// 							if (err) {
			// 								Materialize.toast('Hubo un error actualizando consecutivo de sucursal', 4000, 'red')
			// 							} else {

			// 								Meteor.call('updateRemision', { _id: instance.remisionAbierta()._id }, data, function (error, result) {
			// 									if (error) {
			// 										Materialize.toast('Hubo un error actualizando la remisión', 3000, 'red')
			// 									} else {
			// 										Materialize.toast('Remisión finalizada exitosamente', 2000, 'green')
			// 										instance.descuento(0)
			// 										instance.descuentoTotal(0)
			// 										instance.descuentoContado(0)
			// 										instance.descuentoPorcentual(0)
			// 										window.localStorage.remisionAbierta = window.localStorage.remisionPendiente
			// 										window.localStorage.removeItem("remisionPendiente")
			// 										instance.idRemisionAbierta('')
			// 										instance.remisionCerrada(true)
			// 										instance.cancelarLock(false)
			// 										instance.editLock(false)
			// 										//revisar si es necesario
			// 										// instance.remisionAbierta(Collections.Remisiones.findOne({ _id: window.localStorage.remisionAbierta }))
			// 										instance.catalyzer(2)
			// 										instance.catalyzer2(2)
			// 									}
			// 								})
			// 							}
			// 						})
			// 					}
			// 				})
			// 			} else {
			// 				Materialize.toast('El nuevo total es menor a la cantidad abonada.', 6500, 'red')
			// 				Materialize.toast('Favor de ingresar un total válido', 6500, 'red')
			// 			}

			// 		} else {
			// 			Materialize.toast('Favor de asignar una etiqueta al día de hoy.', 4000, 'red')
			// 		}

			// 	} else {
			// 		Materialize.toast('Realizar remisión separada para servicios urgentes', 4000, 'red')
			// 	}
			// }
		},
		// DETALLE DE PRENDAS (REMISION CERRADA)
		'click .js-detalle-prendaRemision': async function (e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idPR = { _id: context.data.self._id }
			instance.idPrendaRemision(idPR)
			const result = await callMethod('remisionEditar', context.data.self._id)
			// console.log(result)
			const prendaRemision = result.prendaRemision
			// const prendaRemision = Collections.PrendasRemision.findOne(idPR)
			const prendaGlobal = result.prendaGlobal
			// const prendaGlobal = Collections.Prendas.findOne(prendaRemision.idPrenda)
			instance.prenda(result.prendaSucursal)
			// instance.prenda(Collections.PrendasSucursal.findOne({ _id: prendaRemision.idPrendaSucursal }))
			instance.prenda().clave = prendaGlobal.clave
			instance.prenda().nombre = prendaGlobal.nombre
			instance.categoria(result.categoria)
			// instance.categoria(Collections.Categorias.findOne(instance.prenda().idCategoria))
			instance.piezas(prendaRemision.piezas)
			instance.prendaRemisionGrupo(instance.categoria().sigla)
			instance.servicioSucursalSelect(result.servicioSucursal)
			// instance.servicioSucursalSelect(Collections.ServiciosSucursal.findOne({ _id: prendaRemision.idServicioSucursal }))
			instance.prendaRemisionCantidadServicio(prendaRemision.cantidad)
			instance.cantidadServicio(prendaRemision.cantidad)
			instance.prendaRemisionImporte(prendaRemision.importe)
			instance.prendaRemisionNotas(prendaRemision.notas)
			let servicioSucursal = result.servicioSucursal
			// let servicioSucursal = Collections.ServiciosSucursal.findOne({ _id: prendaRemision.idServicioSucursal })
			let servicio = result.servicio
			// let servicio = Collections.Servicios.findOne({ _id: servicioSucursal.idServicio })
			instance.prendaRemisionServicio(servicio.nombre)
		},
		// ABONAR A REMISION
		'click .js-abonar-remision'(e) {
			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				e.preventDefault()
				$('#abonarRemisionModal').openModal({});
				$('.js-abono-remision').val(instance.remisionAdeudo())
				$('.js-abono-remision').focus()
			} else {
				Materialize.toast('Solo se puede abonar a esta remisión en la sucursal que se creó', 4000, 'red')
			}
		},
		'keyup .js-abono-remision'(e) {
			e.preventDefault()
			if (e.keyCode == 13) {
				e.preventDefault()
				let preAbono = document.querySelector('.js-abono-remision').value
				if (preAbono > 0) {
					$('.js-tipoDePago-select').focus()
				} else if (preAbono == 0) {
					Materialize.toast('El abono no puede ser 0.', 4000, 'red')
					$('.js-abono-remision').focus()
				} else if (preAbono < 0) {
					Materialize.toast('El abono no puede ser negativo.', 4000, 'red')
					$('.js-abono-remision').focus()
				}
			}
		},
		'submit .js-abonar-remision-form'(e) {
			e.preventDefault()
		},
		'click .js-abono-remision-cancel'(e) {
			e.preventDefault()
			document.querySelector('.js-abono-remision').value = ''
			document.querySelector('.js-tipoDePago-select').value = ''
			$('#abonarRemisionModal').closeModal({})
		},
		'click .js-abono-remision-accept': async function(e) {
			e.preventDefault()
			instance.abonando(true)
			// console.log(instance.abonando);
			let preAbono = document.querySelector('.js-abono-remision').value
			if (preAbono > 0) {
				let abono = parseFloat(document.querySelector('.js-abono-remision').value),
					idTipoDePago = document.querySelector('.js-tipoDePago-select').value,
					idRemision = instance.remisionAbierta()._id,
					idSucursal = window.localStorage.sucursal,
					adeudo = instance.remisionAbierta().adeudo,
					nuevaDeuda2 = adeudo - abono
				nuevaDeuda2 = nuevaDeuda2.toFixed(2)
				let nuevaDeuda = parseFloat(nuevaDeuda2)
				if (nuevaDeuda < 0 || idTipoDePago == "") {
					if (nuevaDeuda < 0) {
						Session.set('pagoDemas', true)
						instance.abonando(false)
						// Materialize.toast('No puede abonar mas de lo que debe', 3000, 'red')
					} else {
						Session.set('elegirTipoPago', true)
						instance.abonando(false)
						// Materialize.toast('Favor de elegir un tipo de pago', 3000, 'red')
					}
				}else{
					const abonarPago = await callMethod('abonarRemision', idRemision, idSucursal, idTipoDePago, abono, adeudo)
					if (abonarPago && abonarPago.result) {
						document.querySelector('.js-abono-remision').value = ''
						document.querySelector('.js-tipoDePago-select').value = ''
						$('#abonarRemisionModal').closeModal({})
						setTimeout(function () { instance.abonando(false) }, 500)
						//update abono y deuda
						const idRemisionAbierta = instance.idRemisionAbierta()
						const idRemisionPendiente = instance.idRemisionPendiente()
						const idSucursal = window.localStorage.sucursal
						console.log('solicitar info - ', idRemisionAbierta, idRemisionPendiente, idSucursal)
						const result = await callMethod('remisionInfo', idRemisionAbierta, idRemisionPendiente, idSucursal)
						console.log(result)
						instance.remisionAbierta(result.remisionAbierta)
						instance.remisionAdeudo(instance.remisionAbierta().adeudo.toFixed(2))
						let abono = instance.remisionAbierta().total - instance.remisionAbierta().adeudo
						instance.remisionAbono(abono.toFixed(2))
						const estadoRemision = instance.remisionAbierta().estado,
							entragado = instance.remisionAbierta().entregado
						instance.remisionAbono(abono.toFixed(2))
						if (estadoRemision != 0) {
							instance.remisionCerrada(true)
							if (estadoRemision == 2) {
								instance.remisionPagada(true)
							} else {
								instance.remisionPagada(false)
							}
						}
						if (entragado == true) {
							instance.remisionEntregada(true)
						} else {
							instance.remisionEntregada(false)
						}
					} else if(abonarPago && !abonarPago.result){
						Materialize.toast(abonarPago.error, 3000, 'red')
					} else {
						Materialize.toast('Error inesperado', 3000, 'red')
					}
				}
				
				// let abono = parseFloat(document.querySelector('.js-abono-remision').value),
				// 	nuevaDeuda2 = instance.remisionAbierta().adeudo - abono,
				// 	data = {
				// 		idTipoDePago: document.querySelector('.js-tipoDePago-select').value,
				// 		cantidad: abono,
				// 		corteDeCaja: false,
				// 		fecha: instance.date,
				// 		idRemision: instance.remisionAbierta()._id,
				// 		idSucursal: window.localStorage.sucursal,
				// 	}
				// nuevaDeuda2 = nuevaDeuda2.toFixed(2)
				// let nuevaDeuda = parseFloat(nuevaDeuda2)
				// if (nuevaDeuda < 0 || document.querySelector('.js-tipoDePago-select').value == "") {
				// 	if (nuevaDeuda < 0) {
				// 		Session.set('pagoDemas', true)
				// 		instance.abonando(false)
				// 		// Materialize.toast('No puede abonar mas de lo que debe', 3000, 'red')
				// 	} else {
				// 		Session.set('elegirTipoPago', true)
				// 		instance.abonando(false)
				// 		// Materialize.toast('Favor de elegir un tipo de pago', 3000, 'red')
				// 	}
				// } else if (nuevaDeuda == 0) {
				// 	Meteor.call('createPago', data, function (e, r) {
				// 		if (e) {
				// 			Materialize.toast('Hubo un error al grabar el pago', 3000, 'red')
				// 			instance.abonando(false)
				// 		} else {
				// 			Meteor.call('updateRemision', { _id: instance.remisionAbierta()._id }, { $set: { 
				// 				adeudo: nuevaDeuda, 
				// 				estado: 2,
				// 				fechaPagado: moment().format('Y-MM-D') 
				// 			} }, async function (err, res) {
				// 				if (err) {
				// 					Meteor.call('deletePago', { _id: r }, function (error, result) {
				// 						if (error) {
				// 							Materialize.toast('La remisión no se actualizó pero el pago si, favor de contactar al gerente para elminar el pago', 5000, 'red')
				// 							instance.abonando(false)
				// 						} else {
				// 							Materialize.toast('Hubo un error al actualizar la remisión', 3000, 'red')
				// 							instance.abonando(false)
				// 						}
				// 					})
				// 				} else {
				// 					document.querySelector('.js-abono-remision').value = ''
				// 					document.querySelector('.js-tipoDePago-select').value = ''
				// 					$('#abonarRemisionModal').closeModal({})
				// 					setTimeout(function () { instance.abonando(false) }, 500)
				// 					//update abono y deuda
				// 					const idRemisionAbierta = instance.idRemisionAbierta()
				// 					const idRemisionPendiente = instance.idRemisionPendiente()
				// 					const idSucursal = window.localStorage.sucursal
				// 					console.log('solicitar info - ', idRemisionAbierta, idRemisionPendiente, idSucursal)
				// 					const result = await callMethod('remisionInfo', idRemisionAbierta, idRemisionPendiente, idSucursal)
				// 					console.log(result)
				// 					instance.remisionAbierta(result.remisionAbierta)
				// 					instance.remisionAdeudo(instance.remisionAbierta().adeudo.toFixed(2))
				// 					let abono = instance.remisionAbierta().total - instance.remisionAbierta().adeudo
				// 					instance.remisionAbono(abono.toFixed(2))
				// 					const estadoRemision = instance.remisionAbierta().estado,
				// 						entragado = instance.remisionAbierta().entregado
				// 					instance.remisionAbono(abono.toFixed(2))
				// 					if (estadoRemision != 0) {
				// 						instance.remisionCerrada(true)
				// 						if (estadoRemision == 2) {
				// 							instance.remisionPagada(true)
				// 						} else {
				// 							instance.remisionPagada(false)
				// 						}
				// 					}
				// 					if (entragado == true) {
				// 						instance.remisionEntregada(true)
				// 					} else {
				// 						instance.remisionEntregada(false)
				// 					}
				// 				}
				// 			})
				// 		}
				// 	})
				// } else {
				// 	Meteor.call('createPago', data, function (e, r) {
				// 		if (e) {
				// 			Materialize.toast('Hubo un error al grabar el pago', 3000, 'red')
				// 			instance.abonando(false)
				// 		} else {
				// 			Meteor.call('updateRemision', { _id: instance.remisionAbierta()._id }, { $set: { adeudo: nuevaDeuda } }, async function (err, res) {
				// 				if (err) {
				// 					Meteor.call('deletePago', { _id: r }, function (error, result) {
				// 						if (error) {
				// 							Materialize.toast('La remisión no se actualizó pero el pago si, favor de contactar al gerente para elminar el pago', 5000, 'red')
				// 							instance.abonando(false)
				// 						} else {
				// 							Materialize.toast('Hubo un error al actualizar la remisión', 3000, 'red')
				// 							instance.abonando(false)
				// 						}
				// 					})
				// 				} else {
				// 					document.querySelector('.js-abono-remision').value = ''
				// 					document.querySelector('.js-tipoDePago-select').value = ''
				// 					$('#abonarRemisionModal').closeModal({})
				// 					setTimeout(function () { instance.abonando(false) }, 500)
				// 					//update abono y deuda
				// 					const idRemisionAbierta = instance.idRemisionAbierta()
				// 					const idRemisionPendiente = instance.idRemisionPendiente()
				// 					const idSucursal = window.localStorage.sucursal
				// 					console.log('solicitar info - ', idRemisionAbierta, idRemisionPendiente, idSucursal)
				// 					const result = await callMethod('remisionInfo', idRemisionAbierta, idRemisionPendiente, idSucursal)
				// 					console.log(result)
				// 					instance.remisionAbierta(result.remisionAbierta)
				// 					instance.remisionAdeudo(instance.remisionAbierta().adeudo.toFixed(2))
				// 					let abono = instance.remisionAbierta().total - instance.remisionAbierta().adeudo
				// 					instance.remisionAbono(abono.toFixed(2))
				// 				}
				// 			})
				// 		}
				// 	})
				// 	// console.log('test pago')
					
				// }
			} else if (preAbono == 0) {
				Materialize.toast('El abono no puede ser 0.', 4000, 'red')
				instance.abonando(false)
				$('.js-abono-remision').focus()
			} else if (preAbono < 0) {
				Materialize.toast('El abono no puede ser negativo.', 4000, 'red')
				instance.abonando(false)
				$('.js-abono-remision').focus()
			}
		},
		// FACTURAR REMISION
		'click .js-facturar-remision'(e) {
			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				e.preventDefault()
				const id = { idRemision: instance.idRemision().idRemision }
				FlowRouter.go("facturarRemision", id)
			} else {
				Materialize.toast('Solo se puede facturar esta remisión en la sucursal en la que se creó', 4000, 'red')
			}
		},
		// CANCELAR FACTURA
		'click .js-cancelarFactura-button'(e) {
			e.preventDefault()
			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				Meteor.call('cancelarFactura', instance.idRemision().idRemision, (error, result) => {
					if (error) {
						console.log(error)
						Materialize.toast('Hubo un problema con la cancelación', 4000, 'proyecto-toast-negative')
					}
					if (result) {
						Materialize.toast('Estatus de la Factura: Cancelada ', 4000, 'proyecto-toast-positive')
					}
				})
			} else {
				Materialize.toast('Solo se puede cancelar la factura de esta remisión en la sucursal en la que se creó', 4000, 'red')
			}
		},
		// Remision como PPD
		'click .js-facturar-ppd'(e) {
			e.preventDefault()
			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				Meteor.call('remisionPPD', instance.idRemision().idRemision, (error, result) => {
					if (error) {
						console.log(error)
						Materialize.toast('Hubo un problema actualizando la información', 4000, 'proyecto-toast-negative')
					}
					if (result) {
						Materialize.toast('Se actualizo correctamente la información', 4000, 'proyecto-toast-positive')
					}
				})
			} else {
				Materialize.toast('Solo se puede modificar la remision en la sucursal en la que se creó', 4000, 'red')
			}
		},
		// Remision como PPD
		'click .js-facturar-pue'(e) {
			e.preventDefault()
			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				Meteor.call('remisionPUE', instance.idRemision().idRemision, (error, result) => {
					if (error) {
						console.log(error)
						Materialize.toast('Hubo un problema actualizando la información', 4000, 'proyecto-toast-negative')
					}
					if (result) {
						Materialize.toast('Se actualizo correctamente la información', 4000, 'proyecto-toast-positive')
					}
				})
			} else {
				Materialize.toast('Solo se puede modificar la remision en la sucursal en la que se creó', 4000, 'red')
			}
		},
		// GUARDAR REMISION (CERRAR)
		'click .js-cerrar-remision'(e) {
			e.preventDefault()
			instance.idRemision(false)
			instance.remisionCerrada(false)
			instance.remisionAbierta(false)
			instance.idCliente(false)
			instance.numPrendas(0)
			instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
			instance.categoria({ nombre: "Seleccionar Grupo" })
			instance.cantidadServicio(1)
			instance.numPrendas(0)
			instance.piezas(0)
			instance.piezasTotales(0)
			instance.piezasTentativo(0)
			instance.servicioSucursalSelect({ porcentajeCobro: 1 })
			instance.cargo(0)
			instance.descuento(0)
			instance.etiquetaActual(false)
			instance.remisionAdeudo(0)
			instance.remisionAbono(0)
			instance.remisionPagada(false)
			instance.remisionEntregada(false)
			instance.descuento(0),
				instance.descuentoPorcentual(0),
				instance.descuentoContado(0),
				window.localStorage.removeItem("remisionAbierta")
			location.reload()
		},
		'click .js-remision-siguiente'(e) {
			e.preventDefault()
			if (instance.idRemisionSiguiente() != undefined) {
				window.localStorage.remisionAbierta = instance.idRemisionSiguiente()
				instance.idRemisionAbierta(window.localStorage.remisionAbierta)
				instance.catalyzer(instance.catalyzer() + 1)
				instance.catalyzerNav(instance.catalyzerNav() + 1)
			}


		},
		'keyup .js-remision-folio': async function (e) {
			if (e.which === 13) {
				let folio = e.target.value
				folio = folio.toUpperCase()
				// console.log('buscar remision', folio, e)
				const result = await callMethod('getRemisionByFolio', folio)
				const idRemisionFolio = result
				// const idRemisionFolio = Collections.Remisiones.findOne({ folio: folio })
				if (idRemisionFolio != undefined) {
					window.localStorage.remisionAbierta = idRemisionFolio._id
					instance.idRemisionAbierta(window.localStorage.remisionAbierta)
					instance.catalyzerFolio(instance.catalyzerFolio() + 1)
					instance.catalyzerNav(instance.catalyzerNav() + 1)
				}
			}
		},
		'click .js-remision-anterior'(e) {
			e.preventDefault()
			if (instance.idRemisionAnterior() != undefined) {
				window.localStorage.remisionAbierta = instance.idRemisionAnterior()
				instance.idRemisionAbierta(window.localStorage.remisionAbierta)
				instance.catalyzer(instance.catalyzer() + 1)
				instance.catalyzerNav(instance.catalyzerNav() + 1)
			}
		},
		// ENTREGAR REMISION
		'click .js-entregar-remision'(e) {
			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				e.preventDefault()
				$('#entregarRemisionModal').openModal()
			} else {
				Materialize.toast('Solo se puede entregar esta remisión en la sucursal que se creó', 4000, 'red')
			}
		},
		'click .js-entregar-remision-cancel'(e) {
			e.preventDefault()
			$('#entregarRemisionModal').closeModal({})
		},
		'click .js-entregar-remision-accept'(e) {
			e.preventDefault()
			Meteor.call('entregarRemision', { _id: instance.remisionAbierta()._id }, { 
				$set: { 
					entregado: true,
					fechaEntregada: moment().format('Y-MM-D') 
				}
			}, function (e, r) {
				if (e) {
					Materialize.toast('Hubo un error al querer actualizar la remision', 3000, 'red')
				} else {
					$('#entregarRemisionModal').closeModal({})
					location.reload()
				}
			})
		},
		// REROUTING (PENDIENTES E HISTORIAL)
		'click .js-historial-remisiones'(e) {
			e.preventDefault()
			FlowRouter.go('historialRemisiones')
		},
		'click .js-pendientes-remisiones'(e) {
			e.preventDefault()
			FlowRouter.go('pendientesRemisiones')
		},
		// IMPRIMIR REMISION
		'click .resumen-boton-imprimir'(e) {
			e.preventDefault()
			if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
				if (instance.remisionAbierta().impreso) {
					$('#reimpresionModal').openModal();
				} else {
					let idRemision = instance.idRemision().idRemision
					var win = window.open("/printTicket/" + idRemision, '_blank');
					win.focus();
				}
			} else {
				Materialize.toast('Solo se puede imprimir esta remisión en la sucursal que se creó', 4000, 'red')
			}
		},
		'click .js-reimpresion-cancel'(e) {
			e.preventDefault()
			$('#reimpresionModal').closeModal({})
			document.querySelector('.js-reimpresion-password').value = ''
		},
		'click .js-reimpresion-accept'(e) {
			e.preventDefault()
			const pass = document.querySelector("#reimpresionPassword").value,
				id = { _id: instance.idRemision().idRemision },
				concepto = 'reimpresion'
			Meteor.call("verifyPassword", id, pass, concepto, function (e, r) {
				if (e) {
					Materialize.toast(e.reason, 3000, 'red')
				} else {
					let idRemision = instance.idRemision().idRemision
					var win = window.open("/printTicket/" + idRemision, '_blank');
					win.focus();
				}
			})
		},
		// EDITAR LA REMISION
		'click .js-edit-remision'(e) {
			e.preventDefault()
			if (instance.editLock() == true) {
				$('#editarRemisionModal').openModal()
			} else {
				if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
					if (instance.remisionAbierta().facturado === true) {
						Materialize.toast('La remisión ya se encuentra facturada, ya no es posible editarla', 3000, 'red')
					} else if (instance.remisionAbierta().entregado === true) {
						Materialize.toast('La remisión ya se encuentra entregada, ya no es posible editarla', 3000, 'red')
					} else {
						instance.remisionAbono(0)
						instance.remisionAdeudo(0)
						window.localStorage.remisionPendiente = window.localStorage.remisionAbierta
						window.localStorage.removeItem("remisionAbierta")
						instance.remisionCerrada(false)
						instance.remisionAbierta(instance.remisionPendiente())
						// instance.remisionAbierta(Collections.Remisiones.findOne({ _id: window.localStorage.remisionPendiente }))
						instance.catalyzer(4)
						instance.catalyzer2(4)
					}
				} else {
					Materialize.toast('Esta remisión solo puede ser editada en la sucursal que se creó.', 4000, 'red')
				}
			}
		},
		'click .js-editar-remision-cancel'(e) {
			e.preventDefault()
			$('#editarRemisionModal').closeModal({})
			document.querySelector('.js-editar-password').value = ''
		},
		'click .js-editar-remision-accept'(e) {
			e.preventDefault()
			const password = document.querySelector("#editPassword").value,
				id = { _id: instance.idRemision().idRemision },
				concepto = 'edicion'

			Meteor.call('verifyPassword', id, password, concepto, function (err, res) {
				if (res) {
					$('#editarRemisionModal').closeModal({})
					document.querySelector('.js-editar-password').value = ''
					if (instance.remisionAbierta().idSucursal == window.localStorage.sucursal) {
						if (instance.remisionAbierta().facturado === true) {
							Materialize.toast('La remisión ya se encuentra facturada, ya no es posible editarla', 3000, 'red')
						} else if (instance.remisionAbierta().entregado === true) {
							Materialize.toast('La remisión ya se encuentra entregada, ya no es posible editarla', 3000, 'red')
						} else {
							instance.remisionAbono(0)
							instance.remisionAdeudo(0)
							window.localStorage.remisionPendiente = window.localStorage.remisionAbierta
							window.localStorage.removeItem("remisionAbierta")
							instance.remisionCerrada(false)
							instance.remisionAbierta(intance.remisionPendiente())
							// instance.remisionAbierta(Collections.Remisiones.findOne({ _id: window.localStorage.remisionPendiente }))
							instance.catalyzer(4)
							instance.catalyzer2(4)
						}
					} else {
						Materialize.toast('Esta remisión solo puede ser editada en la sucursal que se creó.', 4000, 'red')
					}
				} else {
					Materialize.toast('Contraseña incorrecta.', 5000, 'red')
				}
			})

		},
		// DEVOLUCION
		'click .js-devolucion-cancel'(e) {
			e.preventDefault()
			$('#devolucionModal').closeModal({})
			document.querySelector('.js-devolucion-password').value = ''
		},
		'click .js-devolucion-accept': async function (e) {
			e.preventDefault()
			const result = await callMethod('getPagosByRemision', window.localStorage.remisionAbierta)
			let pagosRemision = result
			// let pagosRemision = Collections.Pagos.find({ idRemision: window.localStorage.remisionAbierta }).fetch()
			let	ids = pagosRemision.map((x) => {
					return x._id
				})
			let devolucion = pagosRemision.map((x) => {
				return x.cantidad
			}),
				cantDev = devolucion.reduce(function (a, b) { return a + b; });
			data = { _id: { $in: ids } }
			const abono = cantDev,
				password = document.querySelector("#devolucionPassword").value,
				id = { _id: instance.idRemision().idRemision },
				concepto = 'devolucion',
				nuevaDeuda = instance.remisionAbierta().adeudo + abono

			Meteor.call('verifyPassword', id, password, concepto, function (err, res) {
				if (res) {
					Meteor.call('updateRemision', { _id: instance.remisionAbierta()._id }, { $set: { adeudo: nuevaDeuda, estado: 1 } }, function (err, res) {
						if (err) {
							Materialize.toast('No se pudo actualizar la remisión', 5000, 'red')
						} else {
							Meteor.call('deletePago', data, function (error, result) {
								if (error) {
									Materialize.toast('La remisión se actualizó pero el pago no fue eliminado, favor de contactar al gerente para elminar el pago', 5000, 'red')
								} else {
									Session.set('devolucionExitosa', true)
									// Materialize.toast('Devolución exitosa', 3000, 'green')
									$('#devolucionModal').closeModal({ complete() { document.getElementById("devolucionPassword").value = '' } })
								}
							})
						}
					})
				} else {
					Materialize.toast('Contraseña incorrecta.', 5000, 'red')
				}
			})
		},
		"click .js-timbrar-pago"(e,template){
			e.preventDefault();
			// template.selectedPago.set(Pagos.findOne(e.currentTarget.getAttribute('rel')));
			// $('#deletePagoModal').openModal();
			Meteor.call('timbrarPago',e.currentTarget.getAttribute('rel'),function(error, result){
				if(error){
					console.log(error);
					Materialize.toast(error.error, 4000, 'proyecto-toast-negative')
				}else if(result){
					
				}
			})
		},
		"click .js-cancelar-timbre-pago"(e,template){
			e.preventDefault();
			// template.selectedPago.set(Pagos.findOne(e.currentTarget.getAttribute('rel')));
			// $('#deletePagoModal').openModal();
			Meteor.call('cancelarTimbrePago', e.currentTarget.getAttribute('rel'), function(error, result){
				if(error){
					console.log(error);
					Materialize.toast(error.error, 4000, 'proyecto-toast-negative')
				}else if(result){
					
				}
			})
		},
		"click .js-eliminar-pago"(e, template){
			$('#cancelarPagoModal').openModal()
			$('.js-cancelar-pago-password').focus()
			Session.set('pagoId', e.currentTarget.getAttribute('rel'))
		},
		"click .js-cancelar-pago-accept"(e, template){
			e.preventDefault();
			const password = document.querySelector("#cancelarPagoPassword").value,
				concepto = 'cancelarPago'
			Meteor.call('verifyPassword', {}, password, concepto, function (err, res) {
				if (res) {
					Meteor.call('eliminarPago', { _id: Session.get('pagoId') }, function (error, result) {
						if (error) {
							Materialize.toast('No se pudo eliminar el pago', 5000, 'red')
						} else {
							Materialize.toast('Se elimino el pago correctamente', 3000, 'red')
							location.reload()
						}
					})
				} else {
					Materialize.toast('Contraseña incorrecta.', 5000, 'red')
				}
			})
			// template.selectedPago.set(Pagos.findOne(e.currentTarget.getAttribute('rel')));
			// $('#deletePagoModal').openModal();
			
		},
		'click .js-cancelar-pago-cancel'(e) {
			e.preventDefault()
			$('#cancelarPagoModal').closeModal({})
			document.querySelector('#cancelarPagoPassword').value = ''
		},
		"click .js-cancelar-entregar-remision"(e, template){
			$('#cancelarEntregaModal').openModal()
			$('.js-cancelar-pago-password').focus()
		},
		'click .js-cancelar-entrega-cancel'(e) {
			e.preventDefault()
			$('#cancelarEntregaModal').closeModal({})
			document.querySelector('#cancelarEntregaPassword').value = ''
		},
		"click .js-cancelar-entrega-accept"(e, template){
			e.preventDefault();
			const password = document.querySelector("#cancelarEntregaPassword").value,
				concepto = 'cancelarEntrega'
			Meteor.call('verifyPassword', {}, password, concepto, function (err, res) {
				if (res) {
					Meteor.call('cancelarEntregaRemision', { _id: instance.idRemision().idRemision }, function (error, result) {
						if (error) {
							Materialize.toast('Error al cancelar entrega', 5000, 'red')
						} else {
							Materialize.toast('Se cancelo la entrega correctamente', 3000, 'red')
							location.reload()
						}
					})
				} else {
					Materialize.toast('Contraseña incorrecta.', 5000, 'red')
				}
			})
			// template.selectedPago.set(Pagos.findOne(e.currentTarget.getAttribute('rel')));
			// $('#deletePagoModal').openModal();
			
		},
	}
});	//END REMISIONES ON CREATED

Template.remisiones.onDestroyed(function () {
	$(document).off('keydown')
})

Template.remisiones.onRendered(function () {
	const instance = this

	$('.datepicker').pickadate({
		selectMonths: true, // Creates a dropdown to control month
		selectYears: 15, // Creates a dropdown of 15 years to control year,
		today: 'Today',
		clear: 'Clear',
		close: 'Ok',
		closeOnSelect: false // Close upon selecting a date,
	});

	// autoNumeric
	// $('.js-remision-importe').autoNumeric('init', {
	// 	minimumValue:-0.01,
	// 	maximumValue:99999999.99,
	// 	digitGroupSeparator:',',
	// 	currencySymbol : '$'
	// });
})

Template.modalBuscarClienteRemisiones.onRendered(function () {
	const instance = this
	$('#tablebuscarClientes').DataTable().cell('tr:eq(0)').focus();
})
