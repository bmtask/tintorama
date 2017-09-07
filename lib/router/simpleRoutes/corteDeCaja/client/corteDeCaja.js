import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.corteDeCaja.onCreated(function () {
	const instance = this
	instance.date = moment().format('DD/MMMM/YYYY')
	instance.pagosSinCorte = {corteDeCaja: false}
	instance.totalCaja = new ReactiveField()
	instance.tablePago = new ReactiveField({hide: 'all'})
	instance.autorun(() => {
		instance.totalPagos = function () {
			const pagos = Collections.Pagos.find(instance.pagosSinCorte).fetch()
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
		$('#realizarCorteModal').openModal()
	},
	'click .js-realizar-corte-cancel' (e, instance) {
		e.preventDefault()
		$('#realizarCorteModal').closeModal()
	},
	'click .js-realizar-corte-accept' (e, instance) {
		e.preventDefault()
		const data = {
			total: instance.totalCaja,
			
		}

	},
})
