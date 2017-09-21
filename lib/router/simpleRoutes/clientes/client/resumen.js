import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.tabResumenCliente.onCreated(function () {
	const instance = this
	instance.ventas =  new ReactiveField()
	instance.pendientes = new ReactiveField()
	instance.autorun( ()=> {
		const ventas = Collections.Remisiones.find({ idCliente: FlowRouter.getParam('id'), entregado: true, estado: 2 }).fetch(),
			pendientes = Collections.Remisiones.find({ idCliente: FlowRouter.getParam('id'), $or: [ {entregado: false}, {estado: 1} ] }).fetch()
		instance.ventas(ventas)
		instance.pendientes(pendientes)
		instance.adeudos = function() {
			let debt = 0
			for (x of instance.pendientes()) {
				debt += x.adeudo
			}
			return numeral(debt).format('$0,0.00')
		}
	})

})
