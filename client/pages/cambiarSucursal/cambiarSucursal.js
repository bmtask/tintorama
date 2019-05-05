import { Collections } from "/lib/collections/schema"

Template.cambiarSucursal.onCreated(function() {
	const instance = this
	instance.sucursal = new ReactiveField()
	instance.templateActual = new ReactiveField()
	instance.sucursales = new ReactiveField()
	instance.user = Meteor.user()
	instance.userRol = instance.user.roles[0] === 'admin' ? 1 : 0 
	instance.autorun(function () {
		// const sucursalesSub = instance.subscribe('simplePublish', "Sucursales", {})
		// if (sucursalesSub.ready()) {
			if(instance.userRol){
				instance.sucursales (Collections.Sucursales.find().fetch())
			}else{
				const filter = {}
				filter.$or=[]
				if(instance.user.idSucursal){
					filter.$or.push({_id: instance.user.idSucursal})
				}
				if(instance.user.idSucursal2){
					filter.$or.push({_id: instance.user.idSucursal2})
				}
				instance.sucursales (Collections.Sucursales.find(filter).fetch())
			}
		// }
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