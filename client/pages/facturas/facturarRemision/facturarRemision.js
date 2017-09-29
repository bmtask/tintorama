import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.facturarRemision.onCreated(function () {
	const instance = this
	instance.remisionActual = new ReactiveField()
	instance.clienteActual = new ReactiveField()
	instance.autorun ( function () {
		let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', {_id: FlowRouter.getParam('idRemision')}),
			clientesSub = instance.subscribe('simplePublish', 'Clientes', {})
		if (remisionesSub.ready()&&clientesSub.ready()) {
			instance.remisionActual(Collections.Remisiones.findOne())
			const idCliente = instance.remisionActual().idCliente
			instance.clienteActual(Collections.Clientes.findOne({_id: idCliente}))
		}
	})
})
