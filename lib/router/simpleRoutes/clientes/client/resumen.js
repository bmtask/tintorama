import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.tabResumenCliente.onCreated(function () {
	const instance = this
	instance.ventas =  new ReactiveField()
	instance.pendientes = new ReactiveField()
	instance.adeudos = new ReactiveField()
	instance.autorun( ()=> {
		let subRemisiones = instance.subscribe('simplePublish', 'Remisiones', {idCliente:FlowRouter.getParam('id')})
		if (subRemisiones.ready()) {
			const ventas = Collections.Remisiones.find({ idCliente: FlowRouter.getParam('id'), entregado: true, estado: 2 }).fetch(),
			pendientes = Collections.Remisiones.find({ 
				idCliente: FlowRouter.getParam('id'), 
				$or: [ 
					{ entregado: false}, 
					{ estado: 1},
				],
				cancelado: { $ne: 1 } 
			}).fetch()


			let debt = 0
			for (x of pendientes) {
				debt += x.adeudo
			}

			instance.ventas(ventas)
			instance.pendientes(pendientes)
			instance.adeudos(numeral(debt).format('$0,0.00'))
		}
	})
})
