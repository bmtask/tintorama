import { Collections } from "/lib/collections/schema"

$(document).keyup(function(e){
	if (e.altKey)
		if (e.keyCode==49) {
			Meteor.logout()
		}
		else if (e.keyCode==48 && Meteor.user().roles[0] == "admin") {
			if (window.localStorage.remisionPendiente == undefined && (window.localStorage.remisionAbierta == undefined || window.localStorage.remisionAbierta == "") ) {
						$('#switchSucursal').openModal();
			}else {
                console.log(window.localStorage.remisionAbierta);
                console.log(window.localStorage.remisionPendiente);
				Materialize.toast('Favor de cerrar la remisión antes de cambiar de sucursal', 3000, 'red')
			}
		}
});

Template.homeLayout.onCreated(function () {
	let instance = this
	// instance.catalyzer = new ReactiveField(0)
	instance.ready = new ReactiveField(false)
	instance.autorun(function () {
		// instance.catalyzer()
		const sucursalesSub = instance.subscribe('simplePublish', 'Sucursales')
		const subPrendas = instance.subscribe("simplePublish","Prendas",{})
		const subTiposDePago = instance.subscribe("simplePublish","TiposDePago",{})
		const subServicios = instance.subscribe("simplePublish","Servicios",{})
		const diasSub = instance.subscribe('simplePublish', 'Dias', {})
		const etiquetasSub = instance.subscribe('simplePublish', 'Etiquetas', { })
		if (
			sucursalesSub.ready() && subPrendas.ready() && subTiposDePago.ready() && subServicios.ready() &&
			diasSub.ready() && etiquetasSub.ready()
		) {
			instance.ready(true)
		}
	})
})

Template.homeLayout.events({
	'click .js-buscar-sucursal-cancel' (e, temp) {
		e.preventDefault()
		$('#switchSucursal').closeModal();
	},
	'click .js-seleccionar-sucursal' (e, instance) {
		e.preventDefault()
		const context = findOwnContext(e.target),
		idS = context.data.self._id
		window.localStorage.removeItem("sucursal")
		window.localStorage.sucursal = idS
		// instance.catalyzer(1)
		if (idS == window.localStorage.sucursal) {
			Materialize.toast('Cambio de Sucursal Exitoso', 1500, 'green')
			window.location.reload();
		}
		$('#switchSucursal').closeModal();
	}
})


Template.homeUser.onRendered(function () {
	const instance = this
	Blaze.renderWithData(Template.navStyles, instance, document.querySelector('.styles-parent-node'))
})

Template.backNav.events({
	'click .js-back' (e, temp) {
		e.preventDefault()
		FlowRouter.go(temp.data.backRoute)
	},
})

Template.homeUserSideNav.onCreated(function () {
	let instance = this
	instance.nombreSucursal = new ReactiveVar()
	instance.autorun(function () {
		FlowRouter.watchPathChange()
		$('.button-collapse').sideNav('hide')
		// sucursalesSub = instance.subscribe('simplePublish', 'Sucursales')

		// if (sucursalesSub.ready()) {
			let nombre = Collections.Sucursales.findOne({_id:window.localStorage.sucursal})
			instance.nombreSucursal.set(nombre ? nombre.nombre : '')
		// }
	})
})

Template.homeUserSideNav.onRendered(function () {
	const instance = this
	$(".button-collapse").sideNav({
		closeOnClick: true
	})
	document.querySelector('.drag-target').classList.add('agr-hide')
	instance.autorun(computation => {
		FlowRouter.watchPathChange()
		const sideItems = instance.findAll('.agr-side-item')
		for (let i of sideItems) {
			if (i.getAttribute('rel') !== FlowRouter.current().route.name) {
				i.classList.remove('agr-active-side-item')
				let sideName = FlowRouter.current().route.options.sideName || null
				if (sideName) {
					if (sideName.constructor !== Array) {
						if (i.getAttribute('rel') === sideName) {
							i.classList.add('agr-active-side-item')
						}
					} else {
						for (let j of sideName) {
							if (i.getAttribute('rel') === j) {
								i.classList.add('agr-active-side-item')
							}
						}
					}
				}
			} else {
				i.classList.add('agr-active-side-item')
			}
		}
	})
})

Template.homeUserSideNav.onDestroyed(function () {
	$('.button-collapse').sideNav('hide')
})

Template.homeUserSideNav.events({
	'click .js-hamburger-menu' (e) {
		e.preventDefault()
		$('.button-collapse').sideNav('show')
	},
})

Template.sideNavItems.events({
	'click .js-side-item' (e, instance) {
		e.preventDefault()
		const link = instance.data.link,
			route = link.route,
			params = link.params,
			user = Meteor.user() || null
		if (route !== "logout") {
			if (!params) {
				FlowRouter.go(route)
			} else {
				const routeParams = {}
				for (let key in params) {
					if (params.hasOwnProperty(key)) {
						let p = params[key]
						if (user && p.query === "userId") {
							routeParams[key] = user[p.field]
						}
					}
				}
				FlowRouter.go(route, routeParams)
			}
		} else {
			Meteor.logout(error => { FlowRouter.go('login') })
		}
	},
})

Template.searchNav.events({
	'click .js-nav-search-open' (e) {
		e.preventDefault()
		let search = document.querySelector('.agr-search-bar')
		search.classList.remove('agr-hide')
		search.querySelector('input').focus()
		// checkBodySize ()
	},
	'click .js-nav-search-close' (e) {
		e.preventDefault()
		let search = document.querySelector('.agr-search-bar')
		search.classList.add('agr-hide')
		search.querySelector('input').value = ''
		Session.set('searchNavText', null)
		// checkBodySize ()
	},
	'keyup .js-nav-search-input' (e) {
		if (e.which === 13) {
			e.preventDefault()
		} else if (e.which === 27) {
			let search = document.querySelector('.agr-search-bar')
			search.classList.add('agr-hide')
			search.querySelector('input').value = ''
			Session.set('searchNavText', null)
			// checkBodySize ()
		}
		let val = e.target.value
		if (val !== '') {
			Session.set('searchNavText', val)
		} else {
			Session.set('searchNavText', null)
		}
	},
})

//TOP NAV APP USER

Template.homeApp.onCreated(function() {
	const instance=this
	instance.search=new ReactiveField(false)
	instance.navOptions = new ReactiveVar()
	instance.customTitle = new ReactiveVar('Regresar')
	instance.currentTab = new ReactiveField(null)
	instance.autorun(computation => {
		FlowRouter.watchPathChange()
		let currentRoute = FlowRouter.current().route
		if (currentRoute && !currentRoute.options.backNav) {
			Session.set('backTrackRoutes', null)
			Session.set('backTrackRoutePaths', null)
		}
		if (Session.get('blogScrollActive') && (currentRoute.name !== "homeUsuario" || currentRoute.name !== "detalleNoticiaApp" || currentRoute.name !== "divisionUser")) {
			Session.set('blogScrollActive', null)
			Session.set('blogScroll', null)
			Session.set('blogLimit', null)
		}
		instance.navOptions.set(FlowRouter.current().route.options)
		Meteor.defer(() => {
			if (!document.querySelector('body.app-1')) {
				document.querySelector('body').classList.add('app-1')
			}
			$('.dropdown-button').dropdown()
		})
	})
})

Template.homeApp.onRendered(function () {
	const instance = this
	Blaze.renderWithData(Template.navStyles, instance, document.querySelector('.styles-parent-node'))
	Meteor.defer(() => {
		$('.dropdown-button').dropdown()
	})
})

Template.homeApp.onDestroyed(function () {
	document.querySelector('body').classList.remove('app-1')
})

Template.homeApp.events({
	'click .js-app-search-open' (e,instance) {
		e.preventDefault()
		instance.search(true)
		Meteor.defer(() => {
			$('.js-app-search-input').focus();
		})
	},
	'click .js-app-search-close' (e,instance) {
		e.preventDefault()
		instance.search(false)
		Meteor.defer(() => {
			$(".button-collapse").sideNav()
			$('.dropdown-button').dropdown()
		})
	},
	'input .js-app-search-input' (e, instance) {
		e.preventDefault()
		let val = e.currentTarget.value,
			blog = findOwnContext(document.querySelector('.js-blog-content')),
			query = blog.data.parent.filter.get()
		if (val !== "") {
			blog.data.parent.filter.set(__.assignIn(query, {
				titulo: {
					$regex: `.*${val}.*`,
					$options: "i",
				}
			}))
		} else {
			delete query.titulo
			blog.data.parent.filter.set(query)
		}
	},
	'click .js-app-menu' (e) {
		e.preventDefault()
		$('.button-collapse').sideNav('show')
	},
	'click .js-back-nav' (e, instance) {
		e.preventDefault()
		let pathsBackTrack = Session.get('backTrackRoutePaths') || null
		if (pathsBackTrack) {
			FlowRouter.go(pathsBackTrack[pathsBackTrack.length-1])
			pathsBackTrack.pop()
			Session.set('backTrackRoutePaths', pathsBackTrack)
		}
		else {
			let userRoles = Meteor.user().roles
			if (userRoles.indexOf('admin') !== -1) {
				FlowRouter.go('home')
			}
			else if (userRoles.indexOf('visor') !== -1) {
				FlowRouter.go('homeVisor')
			}
			else {
				FlowRouter.go('homeUsuario')
			}
		}
	},
})

// SIDE NAV APP USER

Template.homeAppSideNav.onCreated(function () {
	let instance = this
	instance.autorun(function () {
		FlowRouter.watchPathChange()
		$('.button-collapse').sideNav('hide')
	})
})

Template.homeAppSideNav.onRendered(function () {
	const instance = this
	instance.autorun(computation => {
		FlowRouter.watchPathChange()
		const sideItems = instance.findAll('.agr-side-item')
		for (let i of sideItems) {
			if (i.getAttribute('rel') !== FlowRouter.current().route.name) {
				i.classList.remove('agr-active-side-item')
			} else {
				i.classList.add('agr-active-side-item')
			}
		}
		Meteor.defer(() => {
			$(".button-collapse").sideNav({
				closeOnClick: true
			})
			if (document.querySelector('.drag-target')) {
				document.querySelector('.drag-target').classList.add('agr-hide')
			}
		})
	})
})

Template.homeAppSideNav.onDestroyed(function () {
	$('.button-collapse').sideNav('hide')
})

Template.homeAppSideNav.events({
	'click .js-app-menu' (e) {
		e.preventDefault()
		$('.button-collapse').sideNav('show')
	},
})

Template.navStyles.onCreated(function () {
	const instance = this
	instance.navSections = new ReactiveVar(1)
	if (instance.data.navOptions) {
		let navOptions = instance.data.navOptions.get(),
		navSections = 0
		if (navOptions.sideNavIcon||navOptions.backNav||navOptions.titleNav) {
			navSections++
		}
		if (navOptions.logoNav) {
			navSections++
		}
		if (navOptions.searchNav||navOptions.shareNav) {
			navSections++
		}
		if (navSections) {
			instance.navSections.set(navSections)
		}
	}
})
