import { Collections } from '/lib/collections/schema'

numeral = require('numeral')
moment = require('moment')
require('twix')
require('/node_modules/moment/locale/es')
_ = require('underscore')
__ = require('lodash')

Meteor.startup(() => {
	moment.locale('es')
})

export const blockUnblockField = function (e, instance, col) {
	e.preventDefault()
	const _id = instance.dataContext()._id,
		collection = col || "users",
		options = instance.data.options,
		doc = {
			$set: {}
		}
	if (!instance.dataContext().bloqueado) {
		doc.$set.bloqueado = true
	} else {
		doc.$set.bloqueado = false
	}
	Meteor.call('simpleUpdate', _id, doc, collection, (callError, callResult) => {
		if (callError) {
			console.log(callError)
			Materialize.toast(callError.reason || callError.error, 2500, 'red')
		}
		if (callResult) {
			$(`.${options.selector}`).closeModal(eval(options.closeOptions))
			Materialize.toast((!col) ? 'Usuario actualizado exitósamente' : 'Registro actualizado exitósamente', 2500, 'green')
		}
	})
}

export const routeSessionSet = context => {
	let routeObj = { name: context.route.name, params: context.params },
		routePath = context.path,
		routesObjArray = [],
		routesPathArray = []
	if (Session.get('backTrackRoutes') && Session.get('backTrackRoutePaths')) {
		routesObjArray = Session.get('backTrackRoutes'),
		routesPathArray = Session.get('backTrackRoutePaths')
	}
	routesObjArray.push(routeObj)
	routesPathArray.push(routePath)
	Session.set('backTrackRoutes', routesObjArray)
	Session.set('backTrackRoutePaths', routesPathArray)
}

if (Meteor.isClient) {
	Tracker.autorun(function () {
		let userId = Meteor.userId(),
			user = Meteor.user();
		if (userId && !user) {
			return;
		}
		let currentContext = FlowRouter.current(),
			route = currentContext.route;
		if (route) {
			if (user) {
				if (route.group.name == "public") {
					FlowRouter.reload();
				}
			} else {
				if (route.group.name == "private") {
					FlowRouter.reload();
				}
			}
		}
	});
}

const publicRouteNames = [
	"login",
	"reset_password",
	"forgot_password",
	"registro"
];

const privateRouteNames = [
	"usuarios",
	"home",
	"tabular",
	"categorias",
	"pruebaComponents",
	"tests",
	"tests2",
	"tests4",
	"tests5",
	"testRoute",
	"cardTestLayout",
	"catalogoDeportes",
	"detalleDeporte",
	"ligas",
	"usuariosLigas",
	"divisiones",
	"crearNoticia",
	"verNoticia",
	"editarNoticia",
	"usuariosEnLiga",
	"detalleDivision",
	"detalleEquipo",
	"noticias",
	"visores",
	"detalleVisor",
	"detallePartido",
	"torneos",
	"detalleTorneo",
	"pruebasNina",
	"resumenPartido",
	"partidoEnCurso",
	"homeVisor",
	"homeUsuario",
	"misFavoritos",
	"deporteUser",
	"ligaUser",
	"divisionUser",
	"addFavorite",
	"detalleNoticiaApp",
	"equipoUser",
	"clientes",
	"sucursales",
	"detalleSucursal",
	"prendas",
	"asuetos",
	"remisiones",
	"historialRemisiones",
	"pendientesRemisiones",
	"corteDeCaja",
	"historiales",
	"detalleCliente",
	"inventario",
	"adeudoClientes",
	"facturarRemision",
	"printTicket",
	"facturasGlobales",
	"detalleFacturaG",
	"reportes",
	"cambiarSucursal"
];

const freeRouteNames = [
	"verify_email",
	"anyTest"
];

export const roleMap = [
	{ route: "sucursales",				roles: ["admin"], sideNavDisp: ["admin"] },
	{ route: "detalleSucursal",			roles: ["admin"], },
	{ route: "usuarios",				roles: ["admin"], sideNavDisp: ["admin"] },
	{ route: "clientes",				roles: ["admin", "gerente", "empleado" , "gerenteGeneral"], sideNavDisp: true },
	{ route: "detalleCliente",			roles: ["admin", "gerente", "empleado", "gerenteGeneral"], },
	{ route: "prendas",					roles: ["admin"], sideNavDisp: ["admin"] },
	{ route: "asuetos",					roles: ["admin", "gerenteGeneral"], sideNavDisp: ["admin", "gerenteGeneral"] },
	{ route: "remisiones",				roles: ["admin", "gerente", "empleado", "gerenteGeneral"], sideNavDisp: ["admin", "gerente", "empleado", "gerenteGeneral"], sideNavDisp: true },
    { route: "reportes",				roles: ["admin", "gerenteGeneral"], sideNavDisp: ["admin", "gerenteGeneral"], sideNavDisp: true },
	{ route: "historialRemisiones",		roles: ["admin", "gerente", "empleado", "gerenteGeneral"], },
	{ route: "pendientesRemisiones",	roles: ["admin", "gerente", "empleado", "gerenteGeneral"], },
	{ route: "corteDeCaja",				roles: ["admin", "gerente", "gerenteGeneral"], sideNavDisp: ["admin", "gerente", "gerenteGeneral"], sideNavDisp: true },
	{ route: "historiales",				roles: ["admin", "gerenteGeneral"], sideNavDisp: ["admin", "gerenteGeneral"], sideNavDisp: true },
	{ route: "inventario",				roles: ["admin", "gerente", "gerenteGeneral"], sideNavDisp: ["admin", "gerente", "gerenteGeneral"], sideNavDisp: true },
	{ route: "adeudoClientes",			roles: ["admin", "gerente", "empleado", "gerenteGeneral"], sideNavDisp: ["admin", "gerente", "empleado", "gerenteGeneral"], sideNavDisp: true },
	{ route: "facturarRemision",		roles: ["admin", "gerente", "empleado", "gerenteGeneral"], },
	{ route: "printTicket",				roles: ["admin", "gerente", "empleado", "gerenteGeneral"], sideNavDisp: false},
	{ route:"facturasGlobales", 		roles: ["admin"], sideNavDisp:true},
	{ route:"detalleFactuaG", 			roles: ["admin"], sideNavDisp:false},
	{ route:"cambiarSucursal", 			roles: ["admin", "gerente", "empleado", "gerenteGeneral"], sideNavDisp: ["admin", "gerente", "empleado", "gerenteGeneral"], sideNavDisp: true},
	// { route: "usuariosLigas",		roles: ["admin"], sideNavDisp: true },
	// { route: "catalogoDeportes",	roles: ["admin"] , sideNavDisp: true },
	// { route: "usuariosEnLiga",		roles: ["liga"], sideNavDisp: true },
	// { route: "detalleDeporte",		roles: ["admin"] },
	// { route: "ligas",				roles: ["admin"], sideNavDisp: true },
	// { route: "divisiones",			roles: ["admin", "liga"], sideNavDisp: ["liga"] },
	// { route: "detalleDivision",		roles: ["admin", "liga"] },
	// { route: "detalleEquipo",		roles: ["admin", "liga"] },
	// { route: "tabular",				roles: ["admin"] },
	// { route: "tests",				roles: ["admin"] },
	// { route: "tests2",				roles: ["admin"] },
	// { route: "tests4",				roles: ["admin"] },
	// { route: "tests5",				roles: ["admin"] },
	// { route: "testRoute",			roles: ["admin"] },
	// { route: "pruebasNina",			roles: ["admin"] },
	// { route: "visores",				roles: ["admin", "liga"], sideNavDisp: true },
	// { route: "torneos",				roles: ["admin", "liga"], sideNavDisp: true },
	// { route: "detalleTorneo",		roles: ["admin", "liga"] },
	// { route: "detalleVisor",		roles: ["admin", "liga"] },
	// { route: "detallePartido",		roles: ["admin", "liga"] },
	// { route: "crearNoticia",		roles: ["admin", "liga"] },
	// { route: "noticias",			roles: ["admin", "liga"], sideNavDisp: true },
	// { route: "verNoticia",			roles: ["admin", "liga"] },
	// { route: "editarNoticia",		roles: ["admin", "liga"] },
	// { route: "partidoTorneo",		roles: ["admin", "liga"] },
	// { route: "resumenPartido",		roles: ["admin", "liga", "usuario", "visor"] },
	// { route: "partidoEnCurso",		roles: ["admin", "liga", "visor"] },
	// { route: "homeVisor",			roles: ["admin", "liga", "visor"] },
	// { route: "homeUsuario",			roles: ["admin", "liga", "usuario"] },
	// { route: "misFavoritos",		roles: ["admin", "liga", "usuario"], sideNavDisp: true },
	// { route: "deporteUser",			roles: ["admin", "liga", "usuario"] },
	// { route: "ligaUser",			roles: ["admin", "liga", "usuario"] },
	// { route: "divisionUser",		roles: ["admin", "liga", "usuario"] },
	// { route: "addFavorite",			roles: ["admin", "liga", "usuario"] },
	// { route: "equipoUser",			roles: ["admin", "liga", "usuario"] },
];

const firstGrantedRoute = function (preferredRoute) {
	let grantedRoute
	if (preferredRoute && routeGranted(preferredRoute)) return preferredRoute;
	_.every(privateRouteNames, function (route) {
		if (routeGranted(route)) {
			grantedRoute = route;
			return false;
		}
		return true;
	})
	if (grantedRoute) return grantedRoute;
	_.every(publicRouteNames, function (route) {
		if (routeGranted(route)) {
			grantedRoute = route;
			return false;
		}
		return true;
	});
	if (grantedRoute) return grantedRoute;
	_.every(freeRouteNames, function (route) {
		if (routeGranted(route)) {
			grantedRoute = route;
			return false;
		}
		return true;
	});
	if (grantedRoute) return grantedRoute;
	if (!grantedRoute) {
		console.log("All routes are restricted for current user.");
		return "notFound";
	}
	return "";
};

// this function returns true if user is in role allowed to access given route
export const routeGranted = function (routeName) {
	if (!routeName) {
		// route without name - enable access (?)
		return true;
	}
	if (!roleMap || roleMap.length === 0) {
		// this app doesn't have role map - enable access
		return true;
	}
	let roleMapItem = _.find(roleMap, function (roleItem) {
		return roleItem.route == routeName;
	});
	if (!roleMapItem) {
		// page is not restricted
		return true;
	}
	if (!Meteor.userId() || !Meteor.users.findOne(Meteor.userId()).roles) {
		// user is not logged in or doesn't have "role" member
		return false;
	}
	// this page is restricted to some role(s), check if user is in one of allowedRoles
	let allowedRoles = roleMapItem.roles,
		granted = _.intersection(allowedRoles, Meteor.users.findOne(Meteor.userId()).roles);
	if (!granted || granted.length === 0) {
		return false;
	}
	return true;
};

const freeRoutes = FlowRouter.group({
	name: "free",
	triggersEnter: [
		function (context, redirect, stop) {

		}
	]
});

const publicRoutes = FlowRouter.group({
	name: "public",
	triggersEnter: [
		function (context, redirect, stop) {
			if (Meteor.userId()) {
				redirect("home");
			}
		}
	]
});

export const privateRoutes = FlowRouter.group({
	name: "private",
	triggersEnter: [
		function (context, redirect, stop) {
			if (!Meteor.userId()) {
				// user is not logged in - redirect to public home
				redirect("login");
			}
			else{
				if(!routeGranted(context.route.name)) {
					// user is not in allowedRoles - redirect to first granted route
					let redirectRoute = firstGrantedRoute("home");
					redirect(redirectRoute);
				}
			}
		}
	]
});

FlowRouter.notFound = {
	action() {
		Materialize.toast("Página no encontrada", 4000);
		FlowRouter.go(firstGrantedRoute());
	}
};

freeRoutes.route("/verify_email/:token", {
	name: "verify_email",
	action: (routeParams) => {
		Accounts.verifyEmail(routeParams.token, (error) => {
			if (error) {
				//TODO: mensaje de error
			} else {
				FlowRouter.go("/");
				//TODO: mensaje de success;
			}
		});
	}
});

publicRoutes.route("/login", {
	name: "login",

	triggersEnter: [
		function (context, redirect, stop) {}
	],
	action: function (routeParams, routeQuery) {
		BlazeLayout.render('login');
	},
	subscriptions: function (routeParams, routeQuery) {

	},
	triggersExit: [
		function (context, redirect) {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/cambiarSucursal", {
	name: "cambiarSucursal",
	sideNavTitle: "Cambiar Sucursal",
	iconType: false,
	icon: "calendar",
	eventClass: "cambiarSucursal",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'homeStyles',
			nav		: 'homeUser',
			content	: 'cambiarSucursal',
			sideNav : 'homeUserSideNav'
		})
		let title = "Tintorama"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

publicRoutes.route("/reset_password/:token", {
	name: "reset_password",

	triggersEnter: [
		function (context, redirect, stop) {

		}
	],
	action: function (routeParams, routeQuery) {
		BlazeLayout.render('reset_password');
	},
	subscriptions: function (routeParams, routeQuery) {

	},
	triggersExit: [
		function (context, redirect) {
			routeSessionSet(context)
		}
	]
});

publicRoutes.route("/forgot_password", {
	name: "forgot_password",

	triggersEnter: [
		function (context, redirect, stop) {

		}
	],
	action: function (routeParams, routeQuery) {
		BlazeLayout.render('forgot_password');
	},
	subscriptions: function (routeParams, routeQuery) {

	},
	triggersExit: [
		function (context, redirect) {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/faq",{
	name:"faq",

	triggersEnter: [
		function(context,redirect,stop){

		}
	],
	action: function(routeParams, routeQuery){
		let data = {					// Variable donde llenan el data context para el back nav
			title		: "FAQ", 		// Titulo en el nav
			backRoute	: "/",			// Ruta para back button
			navContent	: ""		// Opcional :: Contenido HTML que requieren agregar al nav
		}
		BlazeLayout.render('homeLayout',{
			style	: "faqStyles",		// Template de styles para la pagina actual
			nav		: "backNav",		// Template de nav para la pagina actual
			content	: "faqLayout",	// Template del contenido de la pagina actual
			data						// Data context para el template de back nav
		})
		let title = "Preguntas Frecuentes"
		DocHead.setTitle(title)
	},
	subscriptions: function(routeParams,routeQuery){},
	triggersExit: [
		function(context,redirect){
			routeSessionSet(context)
		}
	]
})

privateRoutes.route("/", {
	name: "home",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'homeStyles',
			nav		: 'homeUser',
			content	: 'homeContent',
			sideNav : 'homeUserSideNav'
		})
		let title = "Tintorama"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
})

privateRoutes.route("/usuarios_menu", {
	name: "usuarios_menu",

	triggersEnter: [
		function (context, redirect, stop) {

		}
	],
	action: function (routeParams, routeQuery) {
		let data = {
			title: "Usuarios"
		}
		BlazeLayout.render('homeLayout', {
			// style	: "catalogoBlogStyles",
			style	: "userTableStyles",
			nav		: "homeUser",
			content	: "usuarios_menu",
			sideNav: "homeUserSideNav",
			data
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions: function (routeParams, routeQuery) {
		// this.register('users', Meteor.subscribe('users_all'));
	},

	triggersExit: [
		function (context, redirect) {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/tabular", {
	name: "tabular",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'tabularTestStyles',
			nav		: 'homeUser',
			content	: 'tabularTestContent',
			sideNav : 'homeUserSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
})

privateRoutes.route("/anyTest", {
	name: "anyTest",
	triggersEnter: [
		(context, redirect, stop) => {
		}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'tabularTestStyles',
			nav		: 'homeApp',
			content	: '',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
})

privateRoutes.route("/pruebaComponents", {
	name: "pruebaComponents",

	triggersEnter: [
		function (context, redirect, stop) {

		}
	],
	action: function (routeParams, routeQuery) {
		let data = {
			title: "Componentes"
		}
		BlazeLayout.render('homeLayout', {
			nav		: "homeUser",
			content	: "componentsPrueba",
			sideNav: "homeUserSideNav",
			data
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions: function (routeParams, routeQuery) {
		// this.register('users', Meteor.subscribe('users_all'));
	},

	triggersExit: [
		function (context, redirect) {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/testRoute/:id/:name", {
	name: "testRoute",
	triggersEnter: [
		(context, redirect, stop) => {
			console.log(context.params)
		}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: "testsTabsStyles",
			nav		: 'homeUser',
			content	: 'testsTabs',
			sideNav : 'homeUserSideNav',
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
})

// Ruta Mia de Pruebas
privateRoutes.route("/pruebasNina", {
	name: "pruebasNina",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: "testsTabsStyles",
			nav		: 'homeUser',
			content	: 'pruebasNinaContent',
			sideNav : 'homeUserSideNav',
		})
		DocHead.setTitle('DAM')
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
})

privateRoutes.route("/catalogoDeportes", {
	name: "catalogoDeportes",
	sideNavTitle: "Deportes",
	iconType: false,
	icon: "futbol-o",
	eventClass: "deportes",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'deportesStyle',
			nav		: 'homeUser',
			content	: 'catalogoDeportes',
			sideNav : 'homeUserSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/catalogoDeportes/:id", {
	name: "detalleDeporte",
	sideName: "catalogoDeportes",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'detalleDeporteStyle',
			nav		: 'homeUser',
			content	: 'detalleDeporte',
			sideNav : 'homeUserSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

publicRoutes.route("/registro", {
	name: "registro",

	triggersEnter: [
		function (context, redirect, stop) {}
	],
	action: function (routeParams, routeQuery) {
		BlazeLayout.render('registro');
	},
	subscriptions: function (routeParams, routeQuery) {

	},
	triggersExit: [
		function (context, redirect) {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/crearNoticia", {
	name: "crearNoticia",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'crearNoticiaStyle',
			nav		: 'homeUser',
			content	: 'crearNoticia',
			sideNav : 'homeUserSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/verNoticia/:idNews", {
	name: "verNoticia",
	sideName: "noticias",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'verNoticiaStyle',
			nav		: 'homeUser',
			content	: 'verNoticia',
			sideNav : 'homeUserSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/editarNoticia/:idNews", {
	name: "editarNoticia",
	sideName: "noticias",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'editarNoticiaStyle',
			nav		: 'homeUser',
			content	: 'editarNoticia',
			sideNav : 'homeUserSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/resumenPartido/:idPartido", {
	name: "resumenPartido",
	sideNavIcon:false,
	backNav:true,
	titleNav:true,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'resumenPartidoStyles',
			nav		: 'homeApp',
			content	: 'resumenPartido',
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/partidoEnCurso/:idPartido", {
	name: "partidoEnCurso",
	sideNavIcon:false,
	backNav:true,
	titleNav:true,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'resumenPartidoStyles',
			nav		: 'homeApp',
			content	: 'partidoEnCurso',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/homeVisor", {
	name: "homeVisor",
	sideNavIcon:true,
	backNav:false,
	titleNav:false,
	logoNav:true,
	shareNav:false,
	searchNav:true,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'homeVisorStyles',
			nav		: 'homeApp',
			content	: 'homeVisor',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/homeUsuario", {
	name: "homeUsuario",
	sideNavIcon:true,
	backNav:false,
	titleNav:false,
	logoNav:true,
	shareNav:false,
	searchNav:true,

	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'homeUsuarioStyles',
			nav		: 'homeApp',
			content	: 'homeUsuario',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/misFavoritos", {
	name: "misFavoritos",
	backNav:true,
	titleNav:true,
	searchNav:true,
	sideNavTitle: "Favoritos",
	iconType: false,
	icon: "star",
	eventClass: "misFavoritos",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'misFavoritosStyles',
			nav		: 'homeApp',
			content	: 'misFavoritos',
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/deportes/:idDeporte/", {
	name: "deporteUser",
	sideNavIcon:false,
	backNav:true,
	titleNav:true,
	logoNav:false,
	shareNav:false,
	searchNav:false,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'deporteUserStyles',
			nav		: 'homeApp',
			content	: 'deporteUser',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/deportes/:idDeporte/ligas/:idLiga", {
	name: "ligaUser",
	sideNavIcon:false,
	backNav:true,
	titleNav:true,
	logoNav:false,
	shareNav:false,
	searchNav:false,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'ligaUserStyles',
			nav		: 'homeApp',
			content	: 'ligaUser',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/deportes/:idDeporte/ligas/:idLiga/divison/:idDivision", {
	name: "divisionUser",
	sideNavIcon:false,
	backNav:true,
	titleNav:true,
	logoNav:false,
	shareNav:false,
	searchNav:true,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'divisionUserStyles',
			nav		: 'homeApp',
			content	: 'divisionUser',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/detalleNoticiaApp/:id", {
	name: "detalleNoticiaApp",
	sideNavIcon:false,
	backNav:true,
	titleNav:true,
	logoNav:false,
	shareNav:true,
	searchNav:false,
	triggersEnter: [
		(context, redirect, stop) => {

		}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'noticiasDetalleStyles',
			nav		: 'homeApp',
			content	: 'noticiasDetalle',
			// sideNav : 'homeAppSideNav'
		})
		let noticia = Collections.Noticias.findOne(routeParams.id)
		DocHead.addMeta({ name: "og:url",	content: FlowRouter.url(FlowRouter.current().path) })
		DocHead.addMeta({ name: "og:type",	content: "article" })
		DocHead.addMeta({ name: "og:title",	content: noticia.titulo })
		if (noticia.image) {
			DocHead.addMeta({ name: "og:image",	content: noticia.image.secure_url })
		}
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/agregarFavorito", {
	name: "addFavorite",
	backNav:true,
	titleNav:true,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'addFavoriteStyles',
			nav		: 'homeApp',
			content	: 'addFavorite'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/deportes/:idDeporte/ligas/:idLiga/divison/:idDivision/equipo/:idEquipo", {
	name: "equipoUser",
	sideNavIcon:false,
	backNav:true,
	titleNav:true,
	logoNav:false,
	shareNav:false,
	searchNav:true,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'divisionUserStyles',
			nav		: 'homeApp',
			content	: 'divisionUser',
			sideNav : 'homeAppSideNav'
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});
privateRoutes.route("/reportes", {
	name: "reportes",
	sideNavTitle: "Reportes",
	iconType: true,
	icon: "assessment",
	eventClass: "reportes",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'reportesStyles',
			nav		: 'homeUser',
			content	: 'reportes',
			sideNav : 'homeUserSideNav'
		})
		let title = "Tintorama"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
});
privateRoutes.route("/remisiones", {
	name: "remisiones",
	sideNavTitle: "Remisiones",
	iconType: true,
	icon: "receipt",
	eventClass: "remisiones",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'remisionesStyles',
			nav		: 'homeUser',
			content	: 'remisiones',
			sideNav : 'homeUserSideNav'
		})
		let title = "Tintorama"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
});
privateRoutes.route("/corteDeCaja", {
	name: "corteDeCaja",
	sideNavTitle: "Corte de Caja",
	iconType: true,
	icon: "monetization_on",
	eventClass: "corteDeCaja",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'corteDeCajaStyles',
			nav		: 'homeUser',
			content	: 'corteDeCaja',
			sideNav : 'homeUserSideNav'
		})
		let title = "Tintorama"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
});
privateRoutes.route("/facturarRemision/:idRemision", {
	name: "facturarRemision",
	eventClass: "facturarRemision",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: 'facturarRemisionStyles',
			nav		: 'homeUser',
			content	: 'facturacion2',
			sideNav : 'homeUserSideNav'
		})
		let title = "Tintorama"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			routeSessionSet(context)
		}
	]
});

privateRoutes.route("/printTicket/:id", {
    name: "printTicket",
    triggersEnter: [
        function(context, redirect, stop) {}
    ],
    action: function(routeParams, routeQuery) {
        BlazeLayout.render('homeLayout', {
            style	: "printTicketStyles",
            nav		: "printNav",
            content	: "printTicket",
            sideNav	: "",
        })
        let title = "Tintorama"
        DocHead.setTitle(title)
    },
    subscriptions: function(routeParams, routeQuery) {},
    triggersExit: [
        function(context, redirect) {}
    ]
});

privateRoutes.route("/facturasGlobales/:id", {
  name: "detalleFacturaG",
  triggersEnter: [
      (context, redirect, stop) => {}
  ],
	action(routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			style	: "detalleFacturaGStyles",
			nav		: "homeUser",
			content	: "detalleFacturaG",
			sideNav	: "homeUserSideNav",
		})
    DocHead.setTitle("Tintorama")
  },
  subscriptions(routeParams, routeQuery) {},
	triggersExit: [
      (context, redirect) => {}
  ]
})
