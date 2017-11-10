import { Collections } from "/lib/collections/schema"

Template.login.onCreated(function() {
	const instance = this
	instance.sucursal = new ReactiveField()
	instance.templateActual = new ReactiveField()
	if (window.localStorage.sucursal) {
		instance.templateActual("postlogin")
	} else {
		instance.templateActual("prelogin")
	}
	instance.sucursales = new ReactiveField()
	instance.autorun(function () {
		const sucursalesSub = instance.subscribe('simplePublish', "Sucursales", {})
		if (sucursalesSub.ready()) {
			instance.sucursales (Collections.Sucursales.find().fetch())
		}
	});
})

Template.prelogin.onCreated(function () {
	const instance = this

})

Template.prelogin.events({
	'click .js-sucursal-card' (e, instance) {
		e.preventDefault()
		window.localStorage.sucursal = e.currentTarget.getAttribute('rel')
		instance.data.templateActual("postlogin");
	},
})

Template.postlogin.onCreated(function() {
	const instance = this
	instance.date = moment(new Date()).format('DD / MMMM / YYYY')
})

Template.postlogin.events({
	'click .js-fake-login-button' (e, instance) {
		e.preventDefault()
		instance.find('button.js-login-button').click()
	},
	'submit .js-login-form': function(e, instance) {
		e.preventDefault();
		// const id = instance.data.sucursal()
		if ($('#loginEmail').val() === '' || $('#loginPassword').val() === '') {

			Materialize.toast('Favor de Ingresar Usuario y Contraseña', 4000)
		} else {
			var username = $('#loginEmail').val();
			var password = $('#loginPassword').val();

			Meteor.loginWithPassword(username, password, function(error) {
				if (error) {
					console.log(error);
					Materialize.toast(error.reason, 4000);
				} else {
					Materialize.toast("Inicio de Sesión Exitoso", 4000, "toast-color");
					switch (Meteor.user().roles[0]) {
						case 'empleado':
							FlowRouter.go("clientes");
							break;
						case 'gerenteGeneral':
							FlowRouter.go("clientes");
							break;
						case 'admin':
							FlowRouter.go("sucursales");
							break;
						case 'gerente':
							FlowRouter.go("clientes");
							break;
					}
				}
			});
		}
	},
	'click .omb_btn-facebook': function(e) {
		e.preventDefault();
		Meteor.loginWithFacebook({
			requestPermissions: ['email' /*, 'user_about_me', 'user_birthday', 'user_location', 'publish_pages', 'publish_actions'*/ ]
		}, function(err) {
			if (err) {
				Materialize.toast("error al login con facebook" + err, 4000)
			} else {
				Materialize.toast("login successfull", 4000)
				if (!Meteor.user().emails) {
					Meteor.call('socialMediaUserReplaceContact', Meteor.user())
					FlowRouter.go("homeUsuario");
				} else {
					FlowRouter.go("homeUsuario");
				}
			}
		});
	},
	'click .omb_btn-google': function(e) {
		e.preventDefault();
		Meteor.loginWithGoogle({
			requestPermissions: ['email', 'profile']
		}, function(err) {
			if (err) {
				Materialize.toast("error al login con google" + err, 4000);
			} else {
				Materialize.toast("login successfull", 4000)
				if (!Meteor.user().emails) {
					Meteor.call('socialMediaUserReplaceContact', Meteor.user())
				}
			}
		});
	}
});

Template.forgot_password.onCreated(function() {
	let instance = this
	instance.date = moment(new Date()).format('DD / MMMM / YYYY')
})
