import { Collections } from "/lib/collections/schema"

Template.homeUsuario.onCreated(function () {
	const instance = this
	instance.deportes = new ReactiveField()
	instance.suscripciones = new ReactiveDict()
	instance.autorun(function(){
		let deportesSub = instance.subscribe('simplePublish','Deportes',{}),
			favoritos = Meteor.user().favoritos
		if(deportesSub.ready()){
			if (favoritos) {
				if (favoritos.divisiones && favoritos.divisiones.length) {
					instance.suscripciones.set('divisiones', favoritos.divisiones)
				}
				else {
					instance.suscripciones.set('divisiones', null)
				}
				if (favoritos.equipos && favoritos.equipos.length) {
					instance.suscripciones.set('equipos', favoritos.equipos)
				}
				else {
					instance.suscripciones.set('equipos', null)
				}
			}
			else {
				instance.suscripciones.set('divisiones', null)
				instance.suscripciones.set('equipos', null)
			}
			instance.deportes(Collections.Deportes.find().fetch());
		}
	});
	instance.selectedTab = new ReactiveField("partidosUsuario")
	
	// if (queryParam) {
	// 	switch (queryParam) {
	// 		case 'js-tab-partidos':
	// 		instance.selectedTab('partidosUsuario')
	// 		break;
	// 		case 'js-tab-noticias':
	// 		instance.selectedTab('noticiasUsuario')
	// 		break;
	// 		case 'js-tab-deportes':
	// 		instance.selectedTab('deportesUsuario')
	// 		break;
	// 		default:
	//
	// 	}
	// }
	// else {
	// 	instance.selectedTab("partidosUsuario")
	// }
	
	instance.tabInfo = new ReactiveField([
		{
			tabName: "PARTIDOS",
			tabId: "js-tab-partidos",
			selector: "js-tab-partidos",
			//True:Material - False:FontAwesome
			iconType: true,
			icon: "timer",
		},
		{
			tabName: "NOTICIAS",
			tabId: "js-tab-noticias",
			selector: "js-tab-noticias",
			iconType: false,
			icon: "newspaper-o",
		},
		{
			tabName: "DEPORTES",
			tabId: "js-tab-deportes",
			selector: "js-tab-deportes",
			iconType: false,
			icon: "futbol-o",
		},
	])
})

Template.homeUsuario.onRendered(function () {
	const instance = this
	Meteor.defer(() => {
		instance.autorun(computation => {
			FlowRouter.watchPathChange()
			let hash = document.querySelector('li.tab a.active').hash,
				tab = hash.replace(/#/g, ''),
				query = FlowRouter.getQueryParam('tab'),
				search = document.querySelector('.js-search.search-icon'),
				close = document.querySelector('.js-app-search-close')
			if (query !== tab) {
				$('ul.app-tabs.tabs').tabs('select_tab', query)
			}
			if (tab !== 'js-tab-noticias' && search) {
				search.classList.add('hide-this')
			} else {
				if (search) {
					search.classList.remove('hide-this')
				}
				if (close) {
					close.click()
				}
			}
		})
	})
})

Template.homeUsuario.events({
	'click .js-tab-partidos' (e, instance) {
		e.preventDefault()
		instance.selectedTab("partidosUsuario")
	},
	'click .js-tab-noticias' (e, instance) {
		e.preventDefault()
		instance.selectedTab("noticiasUsuario")
	},
	'click .js-tab-deportes' (e, instance) {
		e.preventDefault()
		instance.selectedTab("deportesUsuario")
	},
	'click .js-deporte-selector' (e, instance) {
		e.preventDefault()
		let dId=this.info._id
		FlowRouter.go('deporteUser', {idDeporte:dId})
	},
})

Template.noticiasUsuario.onCreated(function () {
	const instance = this
	instance.filter = new ReactiveVar({})
	instance.autorun(computation => {
		let filter = {},
			divisiones = instance.data.suscripciones.get('divisiones'),
			equipos =instance.data.suscripciones.get('equipos')
		if (divisiones || equipos) {
			filter.$or=[]
			if (divisiones) {
				let divisionesFilter = {division:{$in:divisiones}}
				filter.$or.push(divisionesFilter)
			}
			if (equipos) {
				let equiposFilter = {equipo:{$in:equipos}}
				filter.$or.push(equiposFilter)
			}
		}
		instance.filter.set(filter)
	})
})

Template.partidosUsuario.onCreated(function () {
	const instance = this
	let limitDate = moment().subtract(7,'days')._d
	instance.partidosFavoritos = new ReactiveVar()
	instance.partidosProximos = new ReactiveVar()
	instance.loading = new ReactiveVar(true)
	instance.getPartidosDivision = idDivision => {
		let arrayPartidoIds = [],
			torneosDivisionIds = []
		for (let i of Collections.Torneos.find({idDivision}).fetch()) {
			torneosDivisionIds.push(i._id)
		}
		
		let partidosTorneos = Collections.Partidos.find({idTorneo:{$in:torneosDivisionIds},fechaPartido:{$gte:limitDate}},{limit:4,sort:{fechaPartido:1}}).fetch()
		
		for (let i of partidosTorneos) {
			arrayPartidoIds.push(i._id)
		}
		return arrayPartidoIds
	}
	
	instance.getPartidosEquipo = idEquipo => {
		let arrayPartidoIds = [],
			partidosEquipo = Collections.Partidos.find({$or:[{idEquipoHome:idEquipo,fechaPartido:{$gte:limitDate}},{idEquipoAway:idEquipo,fechaPartido:{$gte:limitDate}}]},{limit:4,sort:{fechaPartido:1}}).fetch()
		
		for (let i of partidosEquipo) {
			arrayPartidoIds.push(i._id)
		}
		return arrayPartidoIds
	}
	
	instance.autorun(computation => {
		let subEquipos = instance.subscribe('simplePublish', 'Users',{roles:['equipo']}),
			subDivisiones = instance.subscribe('simplePublish', 'Divisiones',{}),
			subLigas = instance.subscribe('simplePublish', 'Ligas',{}),
			subDeportes = instance.subscribe('simplePublish', 'Deportes', {}),
			subTorneos = instance.subscribe('simplePublish', 'Torneos',{})
			subPartidos = instance.subscribe('simplePublish', 'Partidos', {}),
			subEventos = instance.subscribe('simplePublish', 'Eventos', {}),
			divisiones = instance.data.suscripciones.get('divisiones'),
			equipos = instance.data.suscripciones.get('equipos'),
			partidosFavoritos = [],
			partidosProximos = []
		if (instance.subscriptionsReady()) {
			if (divisiones || equipos) {
				if (divisiones) {
					for (let i of divisiones) {
						let obj = {}
						obj.divisionId = i
						obj.division = Collections.Divisiones.findOne(i).nombre
						obj.ligaId = Collections.Divisiones.findOne(i).idLiga
						obj.liga = Collections.Ligas.findOne(obj.ligaId).nombre
						obj.deporteId = Collections.Ligas.findOne(obj.ligaId).idDeporte
						obj.deporte = Collections.Deportes.findOne(obj.deporteId).nombre
						partidosFavoritos.push(obj)
					}
				}
				if (equipos) {
					for (let i of equipos) {
						let obj = {}
						obj.equipoId = i
						obj.equipo = Meteor.users.findOne(i).profile.name
						obj.divisionId = Meteor.users.findOne(i).idDivision
						obj.division = Collections.Divisiones.findOne(obj.divisionId).nombre
						obj.ligaId = Collections.Divisiones.findOne(obj.divisionId).idLiga
						obj.liga = Collections.Ligas.findOne(obj.ligaId).nombre
						obj.deporteId = Collections.Ligas.findOne(obj.ligaId).idDeporte
						obj.deporte = Collections.Deportes.findOne(obj.deporteId).nombre
						partidosFavoritos.push(obj)
					}
				}
				instance.partidosFavoritos.set(partidosFavoritos)
			}
			let divisionesAll = Collections.Divisiones.find().fetch()
			for (let i of divisionesAll) {
				let obj = {}
				obj.divisionId = i._id
				obj.division = i.nombre
				obj.ligaId = i.idLiga
				obj.liga = Collections.Ligas.findOne(obj.ligaId).nombre
				obj.deporteId = Collections.Ligas.findOne(obj.ligaId).idDeporte
				obj.deporte = Collections.Deportes.findOne(obj.deporteId).nombre
				partidosProximos.push(obj)
			}
			instance.partidosProximos.set(partidosProximos)
			instance.loading.set(false)
		}
		
	})
})

Template.partidosUsuario.events({
	'click .js-goto-partido' (e, instance) {
		e.preventDefault()
		FlowRouter.go('resumenPartido', {idPartido:this.idPartido})
	},
})

Template.favoritosSection.events({
	'click .js-goto-division' (e, instance) {
		e.preventDefault()
		FlowRouter.go('divisionUser', {idDeporte:this.favorito.deporteId,idLiga:this.favorito.ligaId,idDivision:this.favorito.divisionId})
	},
	'click .js-goto-equipo' (e, instance) {
		e.preventDefault()
		FlowRouter.go('equipoUser', {idDeporte:this.favorito.deporteId,idLiga:this.favorito.ligaId,idDivision:this.favorito.divisionId,idEquipo:this.favorito.equipoId})
	},
})

Template.proximosSection.events({
	'click .js-goto-division' (e, instance) {
		e.preventDefault()
		FlowRouter.go('divisionUser', {idDeporte:this.division.deporteId,idLiga:this.division.ligaId,idDivision:this.division.divisionId})
	}
})
