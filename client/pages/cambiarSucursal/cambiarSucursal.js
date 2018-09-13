import { Collections } from "/lib/collections/schema"

Template.cambiarSucursal.onCreated(function() {
	const instance = this
	instance.sucursal = new ReactiveField()
	instance.templateActual = new ReactiveField()
	instance.sucursales = new ReactiveField()
	instance.autorun(function () {
		const sucursalesSub = instance.subscribe('simplePublish', "Sucursales", {})
		if (sucursalesSub.ready()) {
			instance.sucursales (Collections.Sucursales.find().fetch())
		}
	});
})

Template.cambiarSucursal.onCreated(function () {
	const instance = this

})

Template.cambiarSucursal.events({
	'click .js-sucursal-card' (e, instance) {
		e.preventDefault()
		window.localStorage.sucursal = e.currentTarget.getAttribute('rel')
		// instance.data.templateActual("postlogin");
		location.reload()
	},
})