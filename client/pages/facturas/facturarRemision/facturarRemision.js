import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.facturarRemision.onCreated(function () {
	const instance = this
	instance.remisionActual = new ReactiveField()
	instance.clienteActual = new ReactiveField()
	instance.autorun ( function () {
		let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', {_id: FlowRouter.getParam('idRemision')})
		if (remisionesSub.ready()) {
			instance.remisionActual(Collections.Remisiones.findOne())
		}
	})
	instance.autorun ( function () {
		if(instance.remisionActual()){
			const idCliente = instance.remisionActual().idCliente
			clientesSub = instance.subscribe('simplePublish', 'Clientes', {_id: idCliente})
			if(clientesSub.ready()){
				instance.clienteActual(Collections.Clientes.findOne({_id: idCliente}))
			}
		}
	})
})
