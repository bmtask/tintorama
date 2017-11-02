import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.remisiones.onCreated(function () {
	const instance = this
	instance.date = moment().format('DD/MM/YYYY')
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
	instance.servicioSucursal = new ReactiveField()
	instance.servicios = new ReactiveField()
	instance.serviciosSelect = new ReactiveField()
	instance.servicioSucursalSelect = new ReactiveField({porcentajeCobro:1})
	instance.idRemision = new ReactiveField(false)
	instance.idPrendaRemision = new ReactiveField(false)
	instance.cargo =  new ReactiveField(0)
	instance.descuento =  new ReactiveField(0)
	instance.descuentoPorcentual =  new ReactiveField(0)
	instance.descuentoContado =  new ReactiveField(0)
	instance.descuentoTotal =  new ReactiveField(0)
	instance.notaCliente = new ReactiveField()
	instance.tablePrendasRemision = new ReactiveField({hide: 'all'})
	instance.tablePrendasRemisionDetalle = new ReactiveField({hide: 'all'})
	instance.dias = new ReactiveField()
	instance.sucursal = new ReactiveField()
	instance.asuetos = new ReactiveField()
	instance.remisionCerrada =  new ReactiveField(false)
	instance.etiquetaActual = new ReactiveField()
	const diasSub = instance.subscribe('simplePublish', 'Dias', {}),
		etiquetasSub = instance.subscribe('simplePublish', 'Etiquetas', {idSucursal:window.localStorage.sucursal})
	instance.prendaRemisionServicio =  new ReactiveField()
	instance.prendaRemisionCantidadServicio =  new ReactiveField()
	instance.prendaRemisionGrupo =  new ReactiveField()
	instance.prendaRemisionImporte =  new ReactiveField()
	instance.prendaRemisionNotas =  new ReactiveField()
	instance.remisionAdeudo = new ReactiveField(0)
	instance.remisionAbono = new ReactiveField(0)
	instance.remisionPagada = new ReactiveField(false)
	instance.remisionEntregada = new ReactiveField(false)
	instance.catalyzer = new ReactiveField(0)
	instance.catalyzer2 = new ReactiveField(0)
	instance.dismissFalse = {dismissible: false}
	instance.autorun(function () {
		instance.catalyzer()
		let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', {})
		if (window.localStorage.remisionPendiente&&remisionesSub.ready()) {
			instance.idRemision({idRemision:window.localStorage.remisionPendiente})
			instance.remisionAbierta(Collections.Remisiones.findOne({_id:window.localStorage.remisionPendiente}))
			instance.idCliente(instance.remisionAbierta().idCliente)
			instance.remPendientes({
				idCliente: instance.idCliente()._id,
				$or:
					[
						{entregado: false},
						{estado: 1}
					]
			})
			instance.clienteSeleccionado(Collections.Clientes.findOne(instance.remisionAbierta().idCliente))
			instance.numPrendas(instance.remisionAbierta().numPrendas)
		} else if (window.localStorage.remisionAbierta&&remisionesSub.ready()) {
			instance.idRemision({idRemision:window.localStorage.remisionAbierta})
			instance.remisionAbierta(Collections.Remisiones.findOne({_id:window.localStorage.remisionAbierta}))
			instance.idCliente(instance.remisionAbierta().idCliente)
			instance.remPendientes({
				idCliente: instance.idCliente()._id,
				$or:
					[
						{entregado: false},
						{estado: 1}
					]
			})
			instance.clienteSeleccionado(Collections.Clientes.findOne(instance.remisionAbierta().idCliente))
			instance.numPrendas(instance.remisionAbierta().numPrendas)
			instance.etiquetaActual(Collections.Etiquetas.findOne({_id: instance.remisionAbierta().idEtiqueta}))
			instance.prendaRemisionServicio('Seleccionar un elemento de la tabla')
			instance.prendaRemisionCantidadServicio('--')
			instance.prendaRemisionGrupo('--')
			instance.prendaRemisionImporte('--')
			instance.prendaRemisionNotas('Seleccionar un elemento de la tabla para ver detalles')
			instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
			instance.categoria({ nombre: "Seleccionar Grupo" })
			instance.piezas(0)
			instance.remisionAdeudo(instance.remisionAbierta().adeudo.toFixed(2))
			instance.descuentoContado(instance.remisionAbierta().descuento)
			instance.cargo(instance.remisionAbierta().cargo)
			let abono = instance.remisionAbierta().total - instance.remisionAbierta().adeudo,
				estadoRemision = instance.remisionAbierta().estado,
				entragado = instance.remisionAbierta().entregado
			instance.remisionAbono(abono.toFixed(2))
			if (estadoRemision!=0) {
				instance.remisionCerrada(true)
				if (estadoRemision==2) {
					instance.remisionPagada(true)
				}
			}
			if (entragado==true) {
				instance.remisionEntregada(true)
			}
		}
	})
	instance.tiposDePago = new ReactiveField()
	instance.autorun(function () {
		let clientesSub = instance.subscribe('simplePublish', 'Clientes', {}),
			categoriasSub = instance.subscribe('simplePublish', 'Categorias', {}),
			prendasSub = instance.subscribe('simplePublish', 'Prendas', {}),
			serviciosSub = instance.subscribe('simplePublish', 'Servicios', {}),
			servicioSucursalSub = instance.subscribe('simplePublish', 'ServiciosSucursal', {idSucursal:window.localStorage.sucursal, bloqueado:false}),
			sucursalSub = instance.subscribe('simplePublish', 'Sucursales', {_id:window.localStorage.sucursal}),
			tiposDePagoSub = instance.subscribe('simplePublish', 'TiposDePago', {}),
			asuetosSub = instance.subscribe('simplePublish', 'Asuetos', {})
		if ( clientesSub.ready() && categoriasSub.ready() && prendasSub.ready() && serviciosSub.ready() && servicioSucursalSub.ready() && sucursalSub.ready() && asuetosSub.ready() && instance.idCliente() ) {
			instance.servicios(Collections.Servicios.find().fetch())
			instance.servicioSucursal(Collections.ServiciosSucursal.find().fetch())
			instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
			instance.sucursal(Collections.Sucursales.findOne())
			instance.tiposDePago(Collections.TiposDePago.find().fetch())
			instance.asuetos(Collections.Asuetos.find().fetch())
			let listaServicios = instance.servicioSucursal().map( (x) => {
				let servicio = instance.servicios(Collections.Servicios.findOne({_id:x.idServicio}))
				x.nombre = servicio.nombre
				return x
			})
			instance.serviciosSelect(listaServicios)
		}
	})
	instance.autorun(function () {
		instance.precioNumeral = function () {
			instance.servicioSucursalSelect()
			const precio = instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro
			instance.precio(parseFloat(precio.toFixed(2)))
			return numeral(instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro).format('$0,0.00')
		}
	})
	instance.fechaEntregaDB = new ReactiveField()
	instance.autorun(function () {
		instance.fechaEntrega = function () {
			if (window.localStorage.remisionAbierta) {
				return instance.remisionAbierta().fechaEntrega
			} else {
				const prendasRemision = Collections.PrendasRemision.find(instance.idRemision()).fetch()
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
					// console.log('Start----------------------Domingos')
					let verifierD = false,
						verifierA = false,
						diaSem =  moment().day(),
						extraYear = moment(dueDate).year() - moment().year()
						dueDateDif = moment(dueDate).dayOfYear() - moment().dayOfYear()+(extraYear*365)
						sum = diaSem+dueDateDif,
						newDomingos = Math.floor(sum/7),
						check = newDomingos - domingos
					// console.log(moment(dueDate).dayOfYear() + ' - ' + moment().dayOfYear() + ' = ' + dueDateDif)
					// console.log('sum: ' + diaSem + '+' + dueDateDif + '=' + sum)
					// console.log('newDomingos: ' + newDomingos)
					// console.log(newDomingos + ' - ' + domingos + ' = ' + check)
					if (check == 0) {
						verifierD = true
					}

					domingos = newDomingos
					domingos2 = check
					dueDate.add(domingos2, 'days')
					// console.log('due date + domingos: ' + moment(dueDate).format('DD/MM'))
					// console.log('Stop-----Domingos-----Start-----Asuetos')
					let newAsuetos = 0
					for (x of instance.asuetos()) {
						if (moment() <= x.fecha && dueDate >= x.fecha) {
							newAsuetos += 1
						}
					}
					let check2 = newAsuetos - asuetos
					// console.log('newAsuetos: ' + newAsuetos)
					// console.log(newAsuetos + ' - ' + asuetos + ' = ' + check2)
					if (check2 == 0) {
						verifierA = true
					}
					asuetos = newAsuetos
					asuetos2 = check2
					dueDate.add(asuetos2, 'days')
					// console.log('due date + asuetos: ' + moment(dueDate).format('DD/MM'))
					// console.log('Stop-------------------------Asuetos')
					if (verifierA==true&&verifierD==true) {
						i = false
					}
				} while (i)
				instance.fechaEntregaDB(dueDate)
				return moment(dueDate).format('DD/MM/YYYY')
			}
		}
	})
	instance.autorun(function () {
		instance.catalyzer2()
		instance.subtotal = function () {
			const prendasRemision = Collections.PrendasRemision.find(instance.idRemision()).fetch()
			let subtotal = 0
			for (let x of prendasRemision) {
				subtotal = subtotal + x.importe
			}
			return parseFloat(subtotal.toFixed(2))
		}
		instance.descuentoPorcentual(((parseFloat(instance.descuento())/100)*instance.subtotal()).toFixed(2))
		instance.descuentoTotal((0 - 1)*(0 - instance.descuentoPorcentual() - instance.descuentoContado()))
		instance.total = function () {
			const subtotal = instance.subtotal(),
				cargo = instance.cargo()*(0-1),
				descuento = instance.descuentoTotal(),
				suma = subtotal - cargo - descuento
			// Se hizo negativo cargo porque si no al sumar cargo daba NaN
			return parseFloat(suma.toFixed(2))
		}
	})
	instance.view.template.__eventMaps[0] = {
		// SELECCION DE CLIENTE Y ACCIONES CORRESPONDIENTES
		'click .js-nuevo-cliente' (e) {
			e.preventDefault()
			FlowRouter.go('clientes')
		},
		'click .js-buscar-cliente' (e) {
			e.preventDefault()
			 $('#buscarClienteModal').openModal(instance.dismissFalse);
		},
		'click .js-buscar-cliente-cancel' (e) {
			e.preventDefault()
			$('#buscarClienteModal').closeModal({})
		},
		'click .js-seleccionar-cliente' (e) {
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
			instance.idCliente({_id:idC})
			instance.remPendientes({
				idCliente: instance.idCliente()._id,
				$or:
					[
						{entregado: false},
						{estado: 1}
					]
			})
			$('#buscarClienteModal').closeModal({})
			instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
			instance.notaCliente(instance.clienteSeleccionado().nota)
			instance.catalyzer(1)
			$('#notasClienteModal').openModal(instance.dismissFalse)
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
		'click .js-notas-cliente-accept' (e) {
			e.preventDefault()
			const idCliente = instance.idCliente(),
				nuevaNota = document.querySelector('.js-notas-cliente-editar').value,
				data = {$set: {nota: nuevaNota}}
			Meteor.call('updateNotaCliente', idCliente, data, function (e, r) {
				if (e) {
					Materialize.toast('Hubo un error al actualizar los comentarios del cliente', 3000, 'red')
				} else {
					$('#notasClienteModal').closeModal()
					$('#pendientesClienteModal').openModal(instance.dismissFalse)
				}
			})
		},
		'click .js-notas-cliente-cancel' (e){
			e.preventDefault()
			instance.idCliente(false)
			$('#notasClienteModal').closeModal(instance.dismissFalse);
			$('#buscarClienteModal').openModal(instance.dismissFalse);
		},
		'click .js-detalle-remision' (e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				rId = context.data.self._id
				window.localStorage.remisionAbierta = rId
				instance.catalyzer(2)
				$('#pendientesClienteModal').closeModal()
		},
		'click .js-pendientes-cliente-accept' (e) {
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
			Meteor.call( 'createRemision', data, function (error,result) {
				if (error) {
					Materialize.toast('Hubo un error al inicializar la remision', 3000, 'red')
				} else {
					window.localStorage.remisionPendiente = result
					instance.idRemision({idRemision:result})
					instance.remisionAbierta(Collections.Remisiones.findOne({_id:result}))
					instance.catalyzer(1)
					$('#pendientesClienteModal').closeModal()
				}
			})
		},
		'click .js-pendientes-cliente-cancel' (e){
			e.preventDefault()
			instance.idCliente(false)
			$('#pendientesClienteModal').closeModal(instance.dismissFalse);
			$('#buscarClienteModal').openModal(instance.dismissFalse);
		},
		// SELECCION DE GRUPO Y PRENDA
		'keyup .js-select-grupo' (e) {
			e.preventDefault()
			const siglasCat = $('.js-select-grupo').val().toUpperCase()
			if (e.which === 13) {
				const cat = Collections.Categorias.findOne({sigla:siglasCat})
				if (cat) {
					instance.idCat({
						idCategoria	: cat._id,
						idSucursal	: window.localStorage.sucursal
					})
					instance.categoria(Collections.Categorias.findOne({_id:cat._id}))
					$('#buscarPrendaModal').openModal({});
				} else {
					Materialize.toast('Las siglas no coinciden con alguna categoria existente.', 3000, 'red')
				}
			}
		},
		'click .js-buscar-prenda-cancel' (e) {
			e.preventDefault()
			$('#buscarPrendaModal').closeModal({})
		},
		'click .js-seleccionar-prenda' (e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idP = context.data.self._id
			instance.idPrenda({_id:idP})
			instance.prenda(Collections.PrendasSucursal.findOne(instance.idPrenda()))
			document.querySelector('.js-cantidad-servicio').value = 1
			instance.cantidadServicio(1)
			instance.piezas(instance.prenda().cantidad*instance.cantidadServicio())
			document.querySelector('.js-remision-importe').value = (instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
			// $('.js-remision-importe').set(instance.prenda().precio*instance.cantidadServicio())
			$('#buscarPrendaModal').closeModal({})
		},
		// DEFINICION DE CANTIDAD DE PRENDAS
		'keyup .js-cantidad-servicio' (e) {
			e.preventDefault()
			instance.cantidadServicio(document.querySelector('.js-cantidad-servicio').value)
			instance.piezas(instance.prenda().cantidad*instance.cantidadServicio())
			document.querySelector('.js-remision-importe').value = (instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
			// $('.js-remision-importe').set(instance.prenda().precio*instance.cantidadServicio())
		},
		// SELECCION DE SERVICIO
		'change .js-servicio-select' (e) {
			e.preventDefault()
			let idSer = document.querySelector('.js-servicio-select').value
			instance.servicioSucursalSelect(Collections.ServiciosSucursal.findOne({_id:idSer}))
			document.querySelector('.js-remision-importe').value = (instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
		},
		// BAJAR, ELIMINAR Y EDITAR RENGLON (PRENDA/SERVICIO)
		'click .js-prendaRemision-bajar' (e) {
			e.preventDefault()
			if(instance.prenda().nombre!="Seleccionar Prenda"&&document.querySelector('.js-servicio-select').value!="") {
				const idSerSuc = document.querySelector('.js-servicio-select').value,
				servicioSucursal = Collections.ServiciosSucursal.findOne({_id:idSerSuc}),
				data = {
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
					const  uData = {$set:data}
					Meteor.call( 'updatePrendaRemision', instance.idPrendaRemision(), uData, function (error,result) {
						if (error) {
							Materialize.toast('Hubo un error al actualizar el servicio', 3000, 'red')
						} else {
							document.querySelector('.js-select-grupo').value = ''
							document.querySelector('.js-cantidad-servicio').value = ''
							document.querySelector('.js-remision-importe').value = ''
							document.querySelector('.js-remision-notas').value = ''
							instance.categoria({ nombre: "Seleccionar Grupo" })
							instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
							instance.piezas(0)
							instance.idPrendaRemision(false)
							const data = {$set: {
								numPrendas: instance.numPrendas(),
								fechaEntrega: instance.fechaEntrega(),
							}}
							Meteor.call( 'updateRemision', {_id: instance.remisionAbierta()._id}, data, function (e, r) {
								if (e) {
									Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
								} else {
									const a = instance.catalyzer2()
									instance.catalyzer2(a+1)
								}
							})
						}
					})
				} else {
					if (instance.numPrendas()>=instance.sucursal().maxRenglones){
						Materialize.toast('Ha alcanzado el maximo de prendas permitidas por remision', 3000, 'red')
					} else {
						Meteor.call( 'createPrendaRemision', data, function (error, result) {
							if (error) {
								Materialize.toast('Hubo un error al agregar el servicio', 3000, 'red')
							} else {
								document.querySelector('.js-select-grupo').value = ''
								document.querySelector('.js-cantidad-servicio').value = ''
								document.querySelector('.js-remision-importe').value = ''
								document.querySelector('.js-remision-notas').value = ''
								instance.categoria({ nombre: "Seleccionar Grupo" })
								instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
								instance.piezas(0)
								const numPrendas = instance.numPrendas()+1
								instance.numPrendas(numPrendas)
								instance.fechaEntrega()
								Meteor.defer( () => {
									const data = {$set: {
										numPrendas: instance.numPrendas(),
										fechaEntrega: instance.fechaEntrega(),
									}}
									Meteor.call( 'updateRemision', {_id: instance.remisionAbierta()._id}, data, function (e, r) {
										if (e) {
											Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
										} else {
											const a = instance.catalyzer2()
											instance.catalyzer2(a+1)
										}
									})
								})
							}
						})
					}
				}
			} else {
				Materialize.toast('Favor de seleccionar prenda y proceso.', 3000, 'red')
			}
		},
		'click .js-eliminar-prendaRemision' (e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idPR = {_id:context.data.self._id}
			if ( instance.idPrendaRemision()._id==idPR._id ) {
				Materialize.toast('Favor de bajar la prenda antes de eliminar', 3000, 'red')
			} else {
				Meteor.call( 'deletePrendaRemision', idPR, function (e, r) {
					if (e) {
						Materialize.toast('Hubo un error al eliminar la prenda', 3000, 'red')
					} else {
						const numPrendas = instance.numPrendas()-1
						instance.numPrendas(numPrendas)
						const data = {$set: {
							numPrendas: instance.numPrendas(),
							fechaEntrega: instance.fechaEntrega(),
							total: instance.total(),
						}}
						Meteor.call( 'updateRemision', {_id: instance.remisionAbierta()._id}, data, function (e, r) {
							if (e) {
								Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
							}
						})
					}
				})
			}
		},
		'click .js-editar-prendaRemision' (e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idPR = {_id:context.data.self._id}
			instance.idPrendaRemision(idPR)
			const prendaRemision = Collections.PrendasRemision.findOne(idPR)
			instance.prenda(Collections.Prendas.findOne(prendaRemision.idPrenda))
			instance.categoria(Collections.Categorias.findOne(instance.prenda().idCategoria))
			instance.piezas(prendaRemision.piezas)
			document.querySelector('.js-select-grupo').value = instance.categoria().sigla
			document.querySelector('.js-cantidad-servicio').value = prendaRemision.cantidad
			document.querySelector('.js-remision-importe').value = prendaRemision.importe
			document.querySelector('.js-remision-notas').value = prendaRemision.notas
			document.querySelector('.js-servicio-select').value = prendaRemision.idServicioSucursal
		},
		// CARGOS
		'click .js-cargo-contado' (e) {
			e.preventDefault()
			$('#cargoRemisionModal').openModal({});
			$('.js-cargo-remision').focus()
		},
		'click .js-cargo-remision-cancel' (e) {
			e.preventDefault()
			$('#cargoRemisionModal').closeModal({})
		},
		'click .js-cargo-remision-accept' (e) {
			e.preventDefault()
			let cargo = document.querySelector('.js-cargo-remision').value
			if (document.querySelector('.js-cargo-remision').value=='') {
				cargo = 0
			}
			instance.cargo(parseFloat(cargo))
			$('#cargoRemisionModal').closeModal({})
		},
		'submit .js-cargo-contado-form' (e) {
			e.preventDefault()
			let cargo = document.querySelector('.js-cargo-remision').value
			if (document.querySelector('.js-cargo-remision').value=='') {
				cargo = 0
			}
			instance.cargo(parseFloat(cargo))
			$('#cargoRemisionModal').closeModal({})
		},
		// DESCUENTO DE CONTADO
		'click .js-descuento-contado' (e) {
			e.preventDefault()
			$('#descuentoRemisionModal').openModal({});
			$('.js-descuento-remision').focus()
		},
		'click .js-descuento-remision-cancel' (e) {
			e.preventDefault()
			$('#descuentoRemisionModal').closeModal({})
		},
		'click .js-descuento-remision-accept' (e) {
			e.preventDefault()
			let descuento = (parseFloat(document.querySelector('.js-descuento-remision').value)).toFixed(2)
			if (document.querySelector('.js-descuento-remision').value=='') {
				descuento = 0
			}
			instance.descuentoContado(descuento)
			instance.descuento(0)
			instance.descuentoPorcentual(0)
			$('#descuentoRemisionModal').closeModal({})
		},
		'submit .js-descuento-contado-form' (e) {
			e.preventDefault()
			let descuento = (parseFloat(document.querySelector('.js-descuento-remision').value)).toFixed(2)
			if (document.querySelector('.js-descuento-remision').value=='') {
				descuento = 0
			}
			instance.descuentoContado(descuento)
			instance.descuento(0)
			instance.descuentoPorcentual(0)
			$('#descuentoRemisionModal').closeModal({})
		},
		// DESCUENTO PORCENTUAL
		'click .js-descuento-porcentual' (e) {
			e.preventDefault()
			$('#descuentoPorcentualRemisionModal').openModal({});
			$('.js-descuentoPorcentual-remision').focus()
		},
		'click .js-descuentoPorcentual-remision-cancel' (e) {
			e.preventDefault()
			$('#descuentoPorcentualRemisionModal').closeModal({})
		},
		'click .js-descuentoPorcentual-remision-accept' (e) {
			e.preventDefault()
			let descuento = document.querySelector('.js-descuentoPorcentual-remision').value
			if (document.querySelector('.js-descuentoPorcentual-remision').value=='') {
				descuento = 0
			}
			instance.descuento(descuento)
			instance.descuentoContado(0)
			instance.descuentoPorcentual(((parseFloat(descuento)/100)*instance.subtotal()).toFixed(2))
			$('#descuentoPorcentualRemisionModal').closeModal({})
		},
		'submit .js-descuento-porcentual-form' (e) {
			e.preventDefault()
			let descuento = document.querySelector('.js-descuentoPorcentual-remision').value
			if (document.querySelector('.js-descuentoPorcentual-remision').value=='') {
				descuento = 0
			}
			instance.descuento(descuento)
			instance.descuentoContado(0)
			instance.descuentoPorcentual(((parseFloat(descuento)/100)*instance.subtotal()).toFixed(2))
			$('#descuentoPorcentualRemisionModal').closeModal({})
		},
		// CANCELAR LA REMISION
		'click .js-cancelar-remision' (e) {
			e.preventDefault()
			$('#cancelarRemisionModal').openModal()
		},
		'click .js-cancelar-remision-cancel' (e) {
			e.preventDefault()
			$('#cancelarRemisionModal').closeModal()
		},
		'click .js-cancelar-remision-accept' (e) {
			e.preventDefault()
			const idRem = instance.remisionAbierta()._id
			Meteor.call('deletePrendaRemision', {idRemision:idRem}, function (e, r) {
				if (e) {
					Materialize.toast('Hubo un error al eliminar la remision', 3000, 'red')
				} else {
					Meteor.call('deleteRemision', {_id:idRem}, function (err, res) {
						if (err) {
							Materialize.toast('Hubo un error al eliminar la remision', 3000, 'red')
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
							$('#cancelarRemisionModal').closeModal()
						}
					})
				}
			})
		},
		// TERMINAR LA REMISION
		'click .js-terminar-remision' (e) {
			e.preventDefault()
			const prendasRemision = Collections.PrendasRemision.find(instance.idRemision()).fetch()
			if (prendasRemision.length==0) {
				Materialize.toast('No se pueden terminar remisiones sin servicios asignados', 3000, 'red')
			} else {
				let trues = 0,
					falses = 0
				for (let x of prendasRemision) {
					const servicio = Collections.Servicios.findOne({_id:x.idServicio})
					if(servicio.etiquetaRoja) {
						trues += 1
					} else {
						falses += 1
					}
				}
				if (trues==prendasRemision.length||falses==prendasRemision.length) {
					let dia = {}
					if (trues==0) {
						const hoy = new Date(),
							day = hoy.getDay()
						dia = Collections.Dias.findOne({dia:day})
					} else {
						dia = Collections.Dias.findOne({dia:0})
					}
					const idEtiqueta = instance.sucursal() .etiquetas[`${dia._id}`],
						etiqueta = Collections.Etiquetas.findOne({_id:idEtiqueta}),
						siglasFolio = instance.sucursal().siglas,
						consecutivoFolio = instance.sucursal().consecutivo,
						data = {$set:{
							total: instance.total(),
							adeudo: instance.total(),
							subtotal:instance.subtotal(),
							cargo:instance.cargo(),
							descuento:instance.descuentoTotal(),
							fechaEntrega: instance.fechaEntrega(),
							idEtiqueta: idEtiqueta,
							numeroConsecutivo: etiqueta.numeroConsecutivo,
							folio: siglasFolio + consecutivoFolio,
							entregado: false,
							estado: 1,
							idSucursal: window.localStorage.sucursal,
							fechaCreacion: moment().format('DD/MM/YYYY'),
						}},
						consecutivoEtiqueta = {$set: {numeroConsecutivo: etiqueta.numeroConsecutivo + 1}},
						consecutivoSucursal = {$set: {consecutivo: consecutivoFolio + 1}}
					Meteor.call ('updateEtiqueta', {_id: idEtiqueta}, consecutivoEtiqueta, function (e, r) {
						if (e) {
							Materialize.toast('Hubo un error actualizando consecutivo de etiqueta', 4000, 'red')
						} else {
							Meteor.call('updateSucursal', {_id: instance.sucursal()._id}, consecutivoSucursal, function (err, res) {
								if (err) {
									Materialize.toast('Hubo un error actualizando consecutivo de sucursal', 4000, 'red')
								} else {

									Meteor.call('updateRemision', {_id: instance.remisionAbierta()._id}, data, function (error, result) {
										if (error) {
											Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
										} else {
											Materialize.toast('Remision finalizada exitosamente', 2000, 'green')
											instance.descuento(0)
											instance.descuentoTotal(0)
											instance.descuentoContado(0)
											instance.descuentoPorcentual(0)
											window.localStorage.remisionAbierta = window.localStorage.remisionPendiente
											window.localStorage.removeItem("remisionPendiente")
											instance.remisionCerrada(true)
											instance.remisionAbierta(Collections.Remisiones.findOne({_id:window.localStorage.remisionAbierta}))
											instance.catalyzer(2)
											instance.catalyzer2(2)
										}
									})
								}
							})
						}
					})
				} else {
					Materialize.toast('Realizar remision separada para servicios urgentes', 4000, 'red')
				}
			}
		},
		// DETALLE DE PRENDAS (REMISION CERRADA)
		'click .js-detalle-prendaRemision' (e) {
			e.preventDefault()
			const context = findOwnContext(e.target),
				idPR = {_id:context.data.self._id}
			instance.idPrendaRemision(idPR)
			const prendaRemision = Collections.PrendasRemision.findOne(idPR)
			instance.prenda(Collections.Prendas.findOne(prendaRemision.idPrenda))
			instance.categoria(Collections.Categorias.findOne(instance.prenda().idCategoria))
			instance.piezas(prendaRemision.piezas)
			instance.prendaRemisionGrupo(instance.categoria().sigla)
			instance.prendaRemisionCantidadServicio(prendaRemision.cantidad)
			instance.prendaRemisionImporte(prendaRemision.importe)
			instance.prendaRemisionNotas(prendaRemision.notas)
			let servicioSucursal = Collections.ServiciosSucursal.findOne({_id:prendaRemision.idServicioSucursal}),
				servicio = Collections.Servicios.findOne({_id:servicioSucursal.idServicio})
			instance.prendaRemisionServicio(servicio.nombre)
		},
		// ABONAR A REMISION
		'click .js-abonar-remision' (e) {
			e.preventDefault()
			$('#abonarRemisionModal').openModal({});
			$('.js-abono-remision').val(instance.remisionAdeudo())
			$('.js-abono-remision').focus()
		},
		'click .js-abono-remision-cancel' (e) {
			e.preventDefault()
			document.querySelector('.js-abono-remision').value = ''
			document.querySelector('.js-tipoDePago-select').value = ''
			$('#abonarRemisionModal').closeModal({})
		},
		'click .js-abono-remision-accept' (e) {
			e.preventDefault()
			const abono = parseFloat(document.querySelector('.js-abono-remision').value),
				nuevaDeuda = instance.remisionAbierta().adeudo - abono,
				data = {
					idTipoDePago: document.querySelector('.js-tipoDePago-select').value,
					cantidad	: abono,
					corteDeCaja	: false,
					fecha: instance.date,
					idRemision: instance.remisionAbierta()._id,
					idSucursal: window.localStorage.sucursal,
				}
			if (nuevaDeuda<0||document.querySelector('.js-tipoDePago-select').value=="") {
				if (nuevaDeuda<0) {
					Materialize.toast('No puede abonar mas de lo que debe', 3000, 'red')
				} else {
					Materialize.toast('Favor de elegir un tipo de pago', 3000, 'red')
				}
			} else if (nuevaDeuda==0) {
				Meteor.call('createPago', data, function (e, r) {
					if (e) {
						Materialize.toast('Hubo un error al grabar el pago', 3000, 'red')
					} else {
						Meteor.call('updateRemision', {_id: instance.remisionAbierta()._id}, {$set: {adeudo: nuevaDeuda, estado: 2}}, function (err, res) {
							if (err) {
								Meteor.call('deletePago', {_id: r}, function (error, result) {
									if (error) {
										Materialize.toast('La remision no se actualizo pero el pago si, favor de contactar al gerente para elminar el pago', 5000, 'red')
									} else {
										Materialize.toast('Hubo un error al actualizar la remision', 3000, 'red')
									}
								})
							} else {
								document.querySelector('.js-abono-remision').value = ''
								document.querySelector('.js-tipoDePago-select').value = ''
								$('#abonarRemisionModal').closeModal({})
							}
						})
					}
				})
			} else {
				Meteor.call('createPago', data, function (e, r) {
					if (e) {
						Materialize.toast('Hubo un error al grabar el pago', 3000, 'red')
					} else {
						Meteor.call('updateRemision', {_id: instance.remisionAbierta()._id}, {$set: {adeudo: nuevaDeuda}},function (err, res) {
							if (err) {
								Meteor.call('deletePago', {_id: r}, function (error, result) {
									if (error) {
										Materialize.toast('La remision no se actualizo pero el pago si, favor de contactar al gerente para elminar el pago', 5000, 'red')
									} else {
										Materialize.toast('Hubo un error al actualizar la remision', 3000, 'red')
									}
								})
							} else {
								document.querySelector('.js-abono-remision').value = ''
								document.querySelector('.js-tipoDePago-select').value = ''
								$('#abonarRemisionModal').closeModal({})
							}
						})
					}
				})
			}
		},
		// FACTURAR REMISION
		'click .js-facturar-remision' (e) {
			e.preventDefault()
			const id = {idRemision: instance.idRemision().idRemision}
			FlowRouter.go("facturarRemision", id)
		},
		// GUARDAR REMISION (CERRAR)
		'click .js-cerrar-remision' (e) {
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
			instance.servicioSucursalSelect({porcentajeCobro:1})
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
		},
		// ENTREGAR REMISION
		'click .js-entregar-remision' (e) {
			e.preventDefault()
			$('#entregarRemisionModal').openModal()
		},
		'click .js-entregar-remision-cancel' (e) {
			e.preventDefault()
			$('#entregarRemisionModal').closeModal({})
		},
		'click .js-entregar-remision-accept' (e) {
			e.preventDefault()
			Meteor.call('updateRemision', {_id: instance.remisionAbierta()._id}, {$set: {entregado: true}})
			$('#entregarRemisionModal').closeModal({})
		},
		// REROUTING (PENDIENTES E HISTORIAL)
		'click .js-historial-remisiones' (e) {
			e.preventDefault()
			FlowRouter.go('historialRemisiones')
		},
		'click .js-pendientes-remisiones' (e) {
			e.preventDefault()
			FlowRouter.go('pendientesRemisiones')
		},
		'click .resumen-boton-imprimir' (e) {
			e.preventDefault()
			let idRemision = instance.idRemision().idRemision
			var win = window.open("/printTicket/"+idRemision, '_blank');
			win.focus();
			// console.log(idRemision);
			
		},
	}
})

Template.remisiones.onRendered(function () {
	const instance = this

	// const input = document.querySelector('.c-datepicker-input');
	// const picker = new MaterialDatePicker()
	//     .on('submit', (val) => {
	//       input.value = val.format("DD/MM/YYYY");
	//     });
	//
	// input.addEventListener('focus', () => picker.open());

	//Date time picker
	$('.datepicker').pickadate({
		selectMonths: true, // Creates a dropdown to control month
		selectYears: 15 // Creates a dropdown of 15 years to control year
	})
	const input = document.querySelector('.datetimepicker');
	const picker = new MaterialDateTimePicker({
		container: $(instance.find(".datetimepicker-holder")).parent().parent().parent().parent()[0]
	})
	.on('submit', (val) => {
		input.value = val.format("YYYY-MM-DD HH:mm");
	});
	Meteor.defer(() => {
		input.addEventListener('click', () => picker.open() || picker.set(moment()));
	});
	instance.picker = picker;


	//autoNumeric
	// $('.js-remision-importe').autoNumeric('init', {
	// 	minimumValue:-0.01,
	// 	maximumValue:99999999.99,
	// 	digitGroupSeparator:',',
	// 	currencySymbol : '$'
	// });
})

// Template.remisiones.events({
// 	// SELECCION DE CLIENTE Y ACCIONES CORRESPONDIENTES
// 	'click .js-nuevo-cliente' (e, instance) {
// 		e.preventDefault()
// 		FlowRouter.go('clientes')
// 	},
// 	'click .js-buscar-cliente' (e, instance) {
// 		e.preventDefault()
// 		 $('#buscarClienteModal').openModal({});
// 	},
// 	'click .js-buscar-cliente-cancel' (e, instance) {
// 		e.preventDefault()
// 		$('#buscarClienteModal').closeModal({})
// 	},
// 	'click .js-seleccionar-cliente' (e, instance) {
// 		e.preventDefault()
// 		const context = findOwnContext(e.target),
// 			idC = context.data.self._id,
// 			data = {
// 				idCliente: idC,
// 				numPrendas: 0,
// 				fechaEntrega: instance.fechaEntrega(),
// 				total: 0,
// 			}
// 		instance.idCliente({_id:idC})
// 		// instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
// 		Meteor.call( 'createRemision', data, function (error,result) {
// 			if (error) {
// 				Materialize.toast('Hubo un error al inicializar la remision', 3000, 'red')
// 			} else {
// 				window.localStorage.remisionPendiente = result
// 				instance.idRemision({idRemision:result})
// 				instance.remisionAbierta(Collections.Remisiones.findOne({_id:result}))
// 				instance.notaCliente(instance.clienteSeleccionado().nota)
// 				$('#buscarClienteModal').closeModal({})
// 				$('#notasClienteModal').openModal()
// 			}
// 		})
// 	},
// 	'click .js-notas-cliente-accept' (e, instance) {
// 		e.preventDefault()
// 		$('#notasClienteModal').closeModal()
// 	},
// 	// SELECCION DE GRUPO Y PRENDA
// 	'keyup .js-select-grupo' (e, instance) {
// 		e.preventDefault()
// 		const siglasCat = $('.js-select-grupo').val().toUpperCase()
// 		if (e.which === 13) {
// 			const cat = Collections.Categorias.findOne({sigla:siglasCat})
// 			if (cat) {
// 				instance.idCat({idCategoria:cat._id})
// 				instance.categoria(Collections.Categorias.findOne({_id:cat._id}))
// 				$('#buscarPrendaModal').openModal({});
// 			} else {
// 				Materialize.toast('Las siglas no coinciden con alguna categoria existente.', 3000, 'red')
// 			}
// 		}
// 	},
// 	'click .js-buscar-prenda-cancel' (e, instance) {
// 		e.preventDefault()
// 		$('#buscarPrendaModal').closeModal({})
// 	},
// 	'click .js-seleccionar-prenda' (e, instance) {
// 		e.preventDefault()
// 		const context = findOwnContext(e.target),
// 			idP = context.data.self._id
// 		instance.idPrenda({_id:idP})
// 		instance.prenda(Collections.Prendas.findOne(instance.idPrenda()))
// 		document.querySelector('.js-cantidad-servicio').value = 1
// 		instance.cantidadServicio(1)
// 		instance.piezas(instance.prenda().cantidad*instance.cantidadServicio())
// 		document.querySelector('.js-remision-importe').value = (instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
// 		// $('.js-remision-importe').set(instance.prenda().precio*instance.cantidadServicio())
// 		$('#buscarPrendaModal').closeModal({})
// 	},
// 	// DEFINICION DE CANTIDAD DE PRENDAS
// 	'keyup .js-cantidad-servicio' (e, instance) {
// 		e.preventDefault()
// 		instance.cantidadServicio(document.querySelector('.js-cantidad-servicio').value)
// 		instance.piezas(instance.prenda().cantidad*instance.cantidadServicio())
// 		document.querySelector('.js-remision-importe').value = (instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
// 		// $('.js-remision-importe').set(instance.prenda().precio*instance.cantidadServicio())
// 	},
// 	// SELECCION DE SERVICIO
// 	'change .js-servicio-select' (e, instance) {
// 		e.preventDefault()
// 		let idSer = document.querySelector('.js-servicio-select').value
// 		instance.servicioSucursalSelect(Collections.ServiciosSucursal.findOne({_id:idSer}))
// 		document.querySelector('.js-remision-importe').value = (instance.prenda().precio*instance.cantidadServicio()*instance.servicioSucursalSelect().porcentajeCobro).toFixed(2)
// 	},
// 	// BAJAR, ELIMINAR Y EDITAR RENGLON (PRENDA/SERVICIO)
// 	'click .js-prendaRemision-bajar' (e, instance) {
// 		e.preventDefault()
// 		if(instance.prenda().nombre!="Seleccionar Prenda"&&document.querySelector('.js-servicio-select').value!="") {
// 			const idSerSuc = document.querySelector('.js-servicio-select').value,
// 			servicioSucursal = Collections.ServiciosSucursal.findOne({_id:idSerSuc}),
// 			data = {
// 				idRemision: instance.idRemision().idRemision,
// 				idPrenda: instance.prenda()._id,
// 				idServicio: servicioSucursal.idServicio,
// 				idServicioSucursal: idSerSuc,
// 				dias: servicioSucursal.dias,
// 				cantidad: parseInt(document.querySelector('.js-cantidad-servicio').value),
// 				precio: instance.precio(),
// 				importe: parseFloat(document.querySelector('.js-remision-importe').value),
// 				piezas: instance.piezas(),
// 				notas: document.querySelector('.js-remision-notas').value,
// 			}
// 			if (instance.idPrendaRemision()) {
// 				const  uData = {$set:data}
// 				Meteor.call( 'updatePrendaRemision', instance.idPrendaRemision(), uData, function (error,result) {
// 					if (error) {
// 						Materialize.toast('Hubo un error al actualizar el servicio', 3000, 'red')
// 					} else {
// 						document.querySelector('.js-select-grupo').value = ''
// 						document.querySelector('.js-cantidad-servicio').value = ''
// 						document.querySelector('.js-remision-importe').value = ''
// 						document.querySelector('.js-remision-notas').value = ''
// 						instance.categoria({ nombre: "Seleccionar Grupo" })
// 						instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
// 						instance.piezas(0)
// 						instance.idPrendaRemision(false)
// 						const data = {$set: {
// 							numPrendas: instance.numPrendas(),
// 							fechaEntrega: instance.fechaEntrega(),
// 						}}
// 						Meteor.call( 'updateRemision', {_id:window.localStorage.remisionPendiente}, data, function (e, r) {
// 							if (e) {
// 								Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
// 							}
// 						})
// 					}
// 				})
// 			} else {
// 				Meteor.call( 'createPrendaRemision', data, function (error, result) {
// 					if (error) {
// 						Materialize.toast('Hubo un error al agregar el servicio', 3000, 'red')
// 					} else {
// 						document.querySelector('.js-select-grupo').value = ''
// 						document.querySelector('.js-cantidad-servicio').value = ''
// 						document.querySelector('.js-remision-importe').value = ''
// 						document.querySelector('.js-remision-notas').value = ''
// 						instance.categoria({ nombre: "Seleccionar Grupo" })
// 						instance.prenda({ clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 })
// 						instance.piezas(0)
// 						const numPrendas = instance.numPrendas()+1
// 						instance.numPrendas(numPrendas)
// 						const data = {$set: {
// 							numPrendas: instance.numPrendas(),
// 							fechaEntrega: instance.fechaEntrega(),
// 						}}
// 						Meteor.call( 'updateRemision', {_id:window.localStorage.remisionPendiente}, data, function (e, r) {
// 							if (e) {
// 								Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
// 							}
// 						})
// 					}
// 				})
//
// 			}
// 		} else {
// 			Materialize.toast('Favor de seleccionar prenda y proceso.', 3000, 'red')
// 		}
// 	},
// 	'click .js-eliminar-prendaRemision' (e, instance) {
// 		e.preventDefault()
// 		const context = findOwnContext(e.target),
// 			idPR = {_id:context.data.self._id}
// 		if ( instance.idPrendaRemision()._id==idPR._id ) {
// 			Materialize.toast('Favor de bajar la prenda antes de eliminar', 3000, 'red')
// 		} else {
// 			Meteor.call( 'deletePrendaRemision', idPR, function (e, r) {
// 				if (e) {
// 					Materialize.toast('Hubo un error al eliminar la prenda', 3000, 'red')
// 				} else {
// 					const numPrendas = instance.numPrendas()-1
// 					instance.numPrendas(numPrendas)
// 					const data = {$set: {
// 						numPrendas: instance.numPrendas(),
// 						fechaEntrega: instance.fechaEntrega(),
// 						total: instance.total(),
// 					}}
// 					Meteor.call( 'updateRemision', {_id:window.localStorage.remisionPendiente}, data, function (e, r) {
// 						if (e) {
// 							Materialize.toast('Hubo un error actualizando la remision', 3000, 'red')
// 						}
// 					})
// 				}
// 			})
// 		}
// 	},
// 	'click .js-editar-prendaRemision' (e, instance) {
// 		e.preventDefault()
// 		const context = findOwnContext(e.target),
// 			idPR = {_id:context.data.self._id}
// 		instance.idPrendaRemision(idPR)
// 		const prendaRemision = Collections.PrendasRemision.findOne(idPR)
// 		instance.prenda(Collections.Prendas.findOne(prendaRemision.idPrenda))
// 		instance.categoria(Collections.Categorias.findOne(instance.prenda().idCategoria))
// 		instance.piezas(prendaRemision.piezas)
// 		document.querySelector('.js-select-grupo').value = instance.categoria().sigla
// 		document.querySelector('.js-cantidad-servicio').value = prendaRemision.cantidad
// 		document.querySelector('.js-remision-importe').value = prendaRemision.importe
// 		document.querySelector('.js-remision-notas').value = prendaRemision.notas
// 		document.querySelector('.js-servicio-select').value = prendaRemision.idServicioSucursal
// 	},
// 	// CARGOS
// 	'click .js-cargo-contado' (e, instance) {
// 		e.preventDefault()
// 		$('#cargoRemisionModal').openModal({});
// 		$('.js-cargo-remision').focus()
// 	},
// 	'click .js-cargo-remision-cancel' (e, instance) {
// 		e.preventDefault()
// 		$('#cargoRemisionModal').closeModal({})
// 	},
// 	'click .js-cargo-remision-accept' (e, instance) {
// 		e.preventDefault()
// 		instance.cargo(parseFloat(document.querySelector('.js-cargo-remision').value))
// 		$('#cargoRemisionModal').closeModal({})
// 	},
// 	// DESCUENTO DE CONTADO
// 	'click .js-descuento-contado' (e, instance) {
// 		e.preventDefault()
// 		$('#descuentoRemisionModal').openModal({});
// 		$('.js-descuento-remision').focus()
// 	},
// 	'click .js-descuento-remision-cancel' (e, instance) {
// 		e.preventDefault()
// 		$('#descuentoRemisionModal').closeModal({})
// 	},
// 	'click .js-descuento-remision-accept' (e, instance) {
// 		e.preventDefault()
// 		const descuento = (parseFloat(document.querySelector('.js-descuento-remision').value)).toFixed(2)
// 		instance.descuento(descuento)
// 		$('#descuentoRemisionModal').closeModal({})
// 	},
// 	// DESCUENTO PORCENTUAL
// 	'click .js-descuento-porcentual' (e, instance) {
// 		e.preventDefault()
// 		$('#descuentoPorcentualRemisionModal').openModal({});
// 	 	$('.js-descuentoPorcentual-remision').focus()
// 	},
// 	'click .js-descuentoPorcentual-remision-cancel' (e, instance) {
// 		e.preventDefault()
// 		$('#descuentoPorcentualRemisionModal').closeModal({})
// 	},
// 	'click .js-descuentoPorcentual-remision-accept' (e, instance) {
// 		e.preventDefault()
// 		const descuento = ((parseFloat(document.querySelector('.js-descuentoPorcentual-remision').value)/100)*instance.subtotal()).toFixed(2)
// 		instance.descuento(descuento)
// 		$('#descuentoPorcentualRemisionModal').closeModal({})
// 	},
// 	// CANCELAR LA REMISION
// 	'click .js-cancelar-remision' (e, instance) {
// 		e.preventDefault()
// 		$('#cancelarRemisionModal').openModal()
// 	},
// 	'click .js-cancelar-remision-cancel' (e, instance) {
// 		e.preventDefault()
// 		$('#cancelarRemisionModal').closeModal()
// 	},
// 	'click .js-cancelar-remision-accept' (e, instance) {
// 		e.preventDefault()
// 		const idRem = window.localStorage.remisionPendiente
// 		Meteor.call('deletePrendaRemision', {idRemision:idRem}, function (e, r) {
// 			if (e) {
// 				Materialize.toast('Hubo un error al eliminar la remision', 3000, 'red')
// 			} else {
// 				Meteor.call('deleteRemision', {_id:idRem}, function (err, res) {
// 					if (err) {
// 						Materialize.toast('Hubo un error al eliminar la remision', 3000, 'red')
// 					} else {
// 						window.localStorage.removeItem("remisionPendiente")
// 						instance.remisionAbierta(false)
// 						instance.idCliente(false)
// 						$('#cancelarRemisionModal').closeModal()
// 					}
// 				})
// 			}
// 		})
// 	},
// 	// TERMINAR LA REMISION
// 	'click .js-terminar-remision' (e, instance) {
// 		e.preventDefault()
// 		const prendasRemision = Collections.PrendasRemision.find(instance.idRemision()).fetch()
// 		if (prendasRemision.length==0) {
// 			Materialize.toast('No se pueden terminar remisiones sin servicios asignados', 3000, 'red')
// 		} else {
// 			let trues = 0,
// 				falses = 0
// 			for (let x of prendasRemision) {
// 				const servicio = Collections.Servicios.findOne({_id:x.idServicio})
// 				if(servicio.etiquetaRoja) {
// 					trues += 1
// 				} else {
// 					falses += 1
// 				}
// 			}
// 			if (trues==prendasRemision.length||falses==prendasRemision.length) {
// 				Materialize.toast('ahí la llevas', 3000, 'green')
// 			} else {
// 				Materialize.toast('Realizar remision separada para servicios urgentes', 4000, 'red')
// 			}
// 		}
// 	}
// })
