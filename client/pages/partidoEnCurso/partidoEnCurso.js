import { Collections } from "/lib/collections/schema"

function backEvent (e) {
	e.preventDefault()
	FlowRouter.go('homeVisor')
}

Template.partidoEnCurso.onCreated(function () {
	const instance = this
	instance.page = new ReactiveVar('partidoTimeline')
	instance.eventsLayer = new ReactiveVar(false)
	instance.subReady = new ReactiveField(false)
	instance.info = new ReactiveField()
	instance.eventos = new ReactiveField()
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
			instance.subscribe('simplePublish', 'Eventos', { idDeporte: instance.info().liga.idDeporte })
			instance.eventos(Collections.Eventos.find().fetch())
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

Template.partidoEnCurso.onRendered(function () {
	const instance = this
	document.querySelector('.js-back-nav').addEventListener('click', backEvent)
})

Template.partidoEnCurso.onDestroyed(function () {
	document.querySelector('.js-back-nav').removeEventListener('click', backEvent)
})

Template.partidoEnCurso.events({
	'click .js-new-event' (e, instance) {
		e.preventDefault()
		if (instance.info().estado !== 2) {
			instance.eventsLayer.set(true)
		} else {
			Materialize.toast('No es posible agregar eventos', 2500, 'red')
		}
	},
	'click .js-goto-timeline' (e, instance) {
		e.preventDefault()
		instance.page.set('partidoTimeline')
	},
	'click .js-goto-summary' (e, instance) {
		e.preventDefault()
		instance.page.set('partidoResumen')
	},
	'click .js-goto-crono' (e, instance) {
		e.preventDefault()
		instance.page.set('partidoCrono')
	},
	'click .js-edit-summary' (e, instance) {
		e.preventDefault()
		instance.eventsLayer.set(true)
		Meteor.defer(() => {
			let layerInstance = Blaze.getView(document.querySelector('.js-events-layer-selector')).templateInstance()
			layerInstance.newEventPage.set('matchSummary')
		})
	},
	'click .js-delete-event' (e, instance) {
		e.preventDefault()
		let partido = Collections.Partidos.findOne({ _id: FlowRouter.getParam('idPartido') })
		if (partido.estado !== 2) {
			Meteor.call('simpleDelete', this.evento._id, 'EventosPartido', (callError, callResult) => {
				if (callError) {
					console.log(callError)
					Materialize.toast(callError.reason || callError.error, 2500, 'red')
				}
				if (callResult) {
					Materialize.toast('Evento eliminado', 2500, 'green')
				}
			})
		}
	},
})

Template.eventsLayer.onCreated(function () {
	const instance = this
	instance.newEventPage = new ReactiveVar('eventsAll')
	instance.currentEvent = new ReactiveField({})
	instance.currentResumen = new ReactiveField(null)
	instance.buildEvent = obj => {
		let currentObj = instance.currentEvent()
		__.assignIn(currentObj, obj)
		instance.currentEvent(currentObj)
	}
})

Template.eventsLayer.events({
	'click .js-event-exit' (e, instance) {
		e.preventDefault()
		instance.data.parent.eventsLayer.set(false)
		instance.currentEvent({})
	},
	'click .js-select-evento' (e, instance) {
		e.preventDefault()
		instance.buildEvent({
			idPartido: FlowRouter.getParam('idPartido'),
			idEvento: this.evento._id
		})
		if (this.evento.timeBreak || this.evento.evento) {
			instance.newEventPage.set('eventDescription')
		} else {
			instance.newEventPage.set('teamSelector')
		}
	},
	'click .js-evento-inicio, click .js-evento-fin' (e, instance) {
		e.preventDefault()
		const eventos = Collections.EventosPartido.find(
			{
				idPartido: FlowRouter.getParam('idPartido'),
				$or: [
					{ tipoEvento: "INICIO" },
					{ tipoEvento: "FIN" },
				]
			}
		).fetch()
		if (this.inicio || this.fin) {
			if (!__.find(eventos, ['tipoEvento', 'INICIO']) || !__.find(eventos, ['tipoEvento', 'FIN'])) {
				let evento = this.inicio ? "INICIO" : "FIN"
				Meteor.call('agregarInicioFin', FlowRouter.getParam('idPartido'), evento, (callError, callResult) => {
					if (callError) {
						console.log(callError)
						Materialize.toast(callError.reason || callError.error, 2500, 'red')
					}
					if (callResult) {
						instance.data.parent.eventsLayer.set(false)
					}
				})
			} else {
				Materialize.toast('No es posible agregar evento', 2500, 'red')
			}
		}
	},
	'click .js-select-team' (e, instance) {
		e.preventDefault()
		instance.buildEvent({ idEquipo: this.equipo._id })
		instance.newEventPage.set('eventDescription')
	},
	'click .js-create-event' (e, instance) {
		e.preventDefault()
		let tiempo = instance.$('.js-tiempo-evento').autoNumeric('getNumber'),
			inicio = Collections.EventosPartido.findOne({ tipoEvento: "INICIO" }).createdAt,
			now = moment(new Date()),
			start = moment(inicio)
		if (!tiempo) {
			tiempo = now.diff(start, 'minutes')
		}
		instance.buildEvent({
			redaccionSecundaria: instance.find('.js-redaccion-evento').value || "",
			tiempo,
			schema: "EventosPartido",
			collection: "EventosPartido",
		})
		Meteor.call('autoFormInsert', instance.currentEvent(), (callError, callResult) => {
			if (callError) {
				console.log(callError)
				Materialize.toast(callError.reason || callError.error, 2500, 'red')
			}
			if (callResult) {
				instance.currentEvent({})
				instance.data.parent.eventsLayer.set(false)
			}
		})
	},
	'click .js-done-edit-summary' (e, instance) {
		e.preventDefault()
		if (!instance.currentResumen()) {
			instance.data.parent.eventsLayer.set(false)
		} else {
			let obj = {
				$set: {
					resumen: `<p>${instance.currentResumen()}</p>`
				}
			}
			Meteor.call('simpleUpdate', FlowRouter.getParam('idPartido'), obj, 'Partidos', (callError, callResult) => {
				if (callError) {
					console.log(callError)
					Materialize.toast(callError.reason || callError.error, 2500, 'red')
				}
				if (callResult) {
					instance.currentResumen(null)
					instance.data.parent.eventsLayer.set(false)
				}
			})
		}
	},
	'input .js-resumen-partido' (e, instance) {
		e.preventDefault()
		let val = e.currentTarget.value
		if (!val || val === '') {
			instance.currentResumen(null)
		} else {
			instance.currentResumen(val)
		}
	},
})

Template.eventDeporteButton.onRendered(function () {
	const instance = this
	removeExtraStyles('eventDeporteButton')
})

Template.teamSelectButton.onRendered(function () {
	const instance = this
	removeExtraStyles('teamSelectButton')
})

Template.eventDescription.onRendered(function () {
	const instance = this
	Meteor.defer(() => {
		instance.$('input.js-tiempo-evento').autoNumeric('init', {
			minimumValue: "0",
			maximumValue: "999",
			suffixText: "'",
		})
	})
})

Template.eventDescription.events({
	'focus input, focus textarea' (e, instance) {
		e.preventDefault()
		let btns = document.querySelectorAll('.js-event-exit, .js-create-event')
		for (let i of btns) {
			i.classList.add('hide-this')
		}
	},
	'blur input, blur textarea' (e, instance) {
		e.preventDefault()
		let btns = document.querySelectorAll('.js-event-exit, .js-create-event')
		for (let i of btns) {
			i.classList.remove('hide-this')
		}
	},
})

Template.matchSummary.onRendered(function () {
	const instance = this,
		resumen = Collections.Partidos.findOne()
	let html = resumen.resumen || "",
		div = document.createElement('div')
	div.innerHTML = html
	let txt = div.innerText || ""
	if (txt) {
		instance.find('.js-resumen-partido').value = txt
	}
})

Template.matchSummary.events({
	'focus textarea' (e, instance) {
		e.preventDefault()
		let btns = document.querySelectorAll('.js-event-exit, .js-done-edit-summary')
		for (let i of btns) {
			i.classList.add('hide-this')
		}
	},
	'blur textarea' (e, instance) {
		e.preventDefault()
		let btns = document.querySelectorAll('.js-event-exit, .js-done-edit-summary')
		for (let i of btns) {
			i.classList.remove('hide-this')
		}
	},
})
