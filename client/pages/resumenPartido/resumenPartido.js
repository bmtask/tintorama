import { Collections } from "/lib/collections/schema"

function checkOverflow (el) {
	let curOverflow = el.style.overflow
	if (!curOverflow || curOverflow === "visible")
		el.style.overflow = "hidden";
	let isOverflowing = el.clientWidth < el.scrollWidth || el.clientHeight < el.scrollHeight
	el.style.overflow = curOverflow
	return isOverflowing
}

Template.resumenPartido.onCreated(function () {
	const instance = this
	instance.idPartido = new ReactiveVar(FlowRouter.getParam('idPartido'))
	instance.resumenTab = new ReactiveVar('resumenPartidoDetalle')
	instance.tabInfo = new ReactiveField([
		{
			tabName: "detalle",
			selector: "js-detalle-partido",
		},
		{
			tabName: "cronología",
			selector: "js-cronologia-partido",
		},
	])
	instance.info = new ReactiveField()
	instance.subReady = new ReactiveField(false)
	instance.autorun(computation => {
		let sub = instance.subscribe('simplePublish', 'Partidos', { _id: FlowRouter.getParam('idPartido') }, {}, [
			{
				from			: "Torneos",
				localField		: "idTorneo",
				foreignField	: "_id",
				as				: "torneo",
				unwind			: true,
			},
			{
				from			: "Ligas",
				localField		: "torneo.idLiga",
				foreignField	: "_id",
				as				: "liga",
				unwind			: true,
			},
			{
				from			: "users",
				localField		: "idEquipoAway",
				foreignField	: "_id",
				as				: "equipoAway",
				unwind			: true,
			},
			{
				from			: "users",
				localField		: "idEquipoHome",
				foreignField	: "_id",
				as				: "equipoHome",
				unwind			: true,
			},
		])
		if (sub.ready()) {
			instance.info(Collections.Partidos.findOne())
			instance.subReady(true)
			instance.subscribe('simplePublish', 'EventosPartido', {
					idPartido: FlowRouter.getParam('idPartido'),
				},
				{},
				[
					{
						from			: "Eventos",
						localField		: "idEvento",
						foreignField	: "_id",
						as				: "evento",
						unwind			: true,
					}
				]
			)
		}
	})
	instance.getScore = function (idEquipo) {
		let eventos = Collections.EventosPartido.find({ idEquipo }).fetch(),
		score = 0
		for (let key in eventos) {
			if (eventos.hasOwnProperty(key)) {
				if (eventos[key].evento.anotacion) {
					score += eventos[key].evento.puntuacion
				}
			}
		}
		return score
	}
})

Template.resumenPartido.onRendered(function () {
	const instance = this
	Meteor.defer(() => {
		instance.autorun(computation => {
			if (instance.info()) {
				let info = instance.info()
				findOwnContext(document.querySelector('.js-app-nav-selector')).customTitle.set(`${info.equipoHome.profile.name} vs. ${info.equipoAway.profile.name}`)
			}
		})
	})
})

Template.resumenPartido.events({
	'click .js-detalle-partido' (e, instance) {
		e.preventDefault()
		instance.resumenTab.set('resumenPartidoDetalle')
	},
	'click .js-cronologia-partido' (e, instance) {
		e.preventDefault()
		instance.resumenTab.set('resumen-partido-crono')
	},
})

Template.resumenPartidoDetalle.onRendered(function () {
	const instance = this
	let overflow = checkOverflow(instance.find('.resumen span'))
	instance.overflow = new ReactiveField(overflow)
	if (!overflow) {
		instance.find('.expand-button').classList.add('hide-this')
		instance.find('.more-info').classList.add('hide-this')
	}
})

Template.resumenPartidoDetalle.events({
	'click .expand-button' (e, instance) {
		e.preventDefault()
		instance.find('.resumen span').classList.toggle('unclamp-this')
		instance.find('.more-info').classList.toggle('hide-this')
		e.currentTarget.classList.toggle('rotate-this')
	},
})
