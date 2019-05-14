import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';
import { tabularTable } from "/client/components/tabularTable/tabularTable"

Template.corteDeCaja.onCreated(function () {
	const instance = this
	instance.subscriptionsReady = new ReactiveField(false)
	instance.date = moment().format('DD/MMMM/YYYY')
	instance.pagosSinCorte = new ReactiveField({
		corteDeCaja: false,
		idSucursal: window.localStorage.sucursal
	 })
	instance.totalCaja = new ReactiveField()
	instance.tablePago = new ReactiveField({
		// hide		: 'search',
		// excelBtn 	: 'js-excelPagos',
		excelBtn 	: undefined,
	})
	instance.tiposDePago = new ReactiveField([])
	instance.pagos = new ReactiveField([])
	instance.autorun(() => {
		// let tiposDePagoSub = instance.subscribe('simplePublish', 'TiposDePago', {})
		// let pagosSub = instance.subscribe('simplePublish', 'Pagos', instance.pagosSinCorte())
		// if (pagosSub.ready()) {
		// 	instance.subscriptionsReady(true)
		// 	instance.tiposDePago(Collections.TiposDePago.find().fetch())
		// }
		instance.tiposDePago(Collections.TiposDePago.find().fetch())
		Meteor.call('getPagosByCorte', instance.pagosSinCorte(), function(error, result){
			if(error){
				console.log(error)
				Materialize.toast('Error de carga', 3000, 'red')
			}else{
				instance.subscriptionsReady(true)
				instance.pagos(result)
			}
		})
	})
	instance.autorun(() => {
		instance.totalPagos = function () {
			// const pagos = Collections.Pagos.find(instance.pagosSinCorte()).fetch()
			const pagos = instance.pagos()
			let total = 0
			for (let x of pagos) {
				total = total + x.cantidad
			}
			instance.totalCaja(total)
			return numeral(total).format('$0,0.00')
		}
	})
})

Template.corteDeCaja.events({
	'click .js-realizar-corte' (e, instance) {
		e.preventDefault()
		// const condicional = Collections.Pagos.find(instance.pagosSinCorte()).fetch()
		const condicional = instance.pagos()
		if (condicional.length>=1) {
			$('#realizarCorteModal').openModal()
		} else {
			Materialize.toast('No hay pagos para realizar el corte', 3000, 'red')
		}
	},
	'click .js-realizar-corte-cancel' (e, instance) {
		e.preventDefault()
		$('#realizarCorteModal').closeModal()
	},
	'click .js-realizar-corte-accept' (e, instance) {
		e.preventDefault()

		// const pagos = Collections.Pagos.find(instance.pagosSinCorte()).fetch()
		const pagos = instance.pagos()
			let tiposDePago = [],
				tDePDisplay = []
			for (let x of pagos) {
				const condicional = _.find(tiposDePago,{id:x.idTipoDePago})
				if (condicional) {
					const index = tiposDePago.indexOf(condicional)
					tiposDePago[index].cantidad += x.cantidad
				} else {
					tiposDePago.push({
						cantidad: x.cantidad,
						id: x.idTipoDePago
					})
				}
			}
			for (let y of tiposDePago) {
				const tipoDePago = _.find(instance.tiposDePago(), {_id: y.id})
				tDePDisplay.push({
					nombre: tipoDePago ? tipoDePago.nombre : '',
					cantidad: numeral(y.cantidad).format('$0,0.00')
				})
			}
			let pagosDesglosados = tDePDisplay


		// const pagosObj = Collections.Pagos.find(instance.pagosSinCorte()).fetch()
		const pagosObj = instance.pagos()
        const idRemisiones = pagosObj.map(function(remision){
            return remision.idRemision
        })
		if (pagosObj.length>=1) {
			const data = {
				total: instance.totalCaja(),
				desglosado: pagosDesglosados,
				fecha: instance.date,
				idSucursal: window.localStorage.sucursal,
                idRemisiones: idRemisiones
			}
			Meteor.call('createCorteDeCaja', data, function (error, result) {
				if (error) {
					Materialize.toast('Hubo un error al crear el corte de caja', 3000, 'red')
				} else {
					const ids = []
					for (let x of pagosObj) {
						ids.push(x._id)
					}
					Meteor.call('updatePago', ids, result, function (err, res) {
						if (err) {
							Materialize.toast('Hubo un error al actualizar los pagos', 3000, 'red')
						} else {
							Materialize.toast('Corte de caja exitoso', 2000, 'green')
							instance.pagosSinCorte({_id:'fake'})
							Meteor.defer(function(){
				              instance.pagosSinCorte({corteDeCaja: false,
											idSucursal: window.localStorage.sucursal})
				            });
							$('#realizarCorteModal').closeModal()
						}
					})
				}
			})
		} else {
			Materialize.toast('No hay pagos para realizar el corte', 3000, 'red')
		}
	},
	'click .js-excelPagos' (e, instance) {
		e.preventDefault();
		var nameFile = 'corteCaja.csv';
		let tabularSelector = findOwnContext($("#tablePago_wrapper")[0]).tabular.pubSelector.get();
		let selector = {
			$and: [{

			}, tabularSelector]
		};
		let params = {
			col: 'Pagos',
			selector: selector,
			joins: [
				{
					from			: "Sucursales",
					localField		: "idSucursal",
					foreignField	: "_id",
					as				: "sucursal",
					unwind			: true,
				},
				{
					from			: "TiposDePago",
					localField		: "idTipoDePago",
					foreignField	: "_id",
					as				: "tipoDePago",
					unwind			: true,
				},
				{
					from			: "Remisiones",
					localField		: "idRemision",
					foreignField	: "_id",
					as				: "remision",
					unwind			: true,
				},
			],
			aggregate: [
				{
					$project: {
						_id: 0,
						"Sucursal": {
							$ifNull: ["$sucursal.nombre", ""]
						},
						"Remision": {
							$ifNull: ["$remision.folio", ""]
						},
						"Pago": {
							$ifNull: ["$cantidad", ""]
						},
						"TipoPago": {
							$ifNull: ["$tipoDePago.nombre", ""]
						},
						"Fecha": {
							$ifNull: ["$fecha", ""]
						},
					}
				}
			]
		}
		Meteor.call('downloadExcel', params, function (err, fileContent) {
			if (err) {
				console.log(err);
			} else
			if (fileContent) {
				//   console.log(fileContent);
				var blob = new Blob([fileContent], {
					type: "text/plain;charset=utf-8"
				});
				saveAs(blob, nameFile);
			}
		});
	}
})
