import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.corteDeCaja.onCreated(function () {
	const instance = this
	instance.pagosSinCorte = { corteDeCaja: false}
	instance.totalPagos = new ReactiveField(numeral(1278356.32).format('$0,0.00'))
	instance.tablePago = new ReactiveField({hide: 'all'})
})
