import { Collections } from "/lib/collections/schema"

Template.eventsCrono.onCreated(function () {
	const instance = this
	let idPartido = instance.data.idPartido
	instance.eventos = new ReactiveVar()
	instance.autorun(computation => {
		let sub = instance.subscribe('simplePublish', 'Partidos', { _id: idPartido }, {}, [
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
		])
		if (sub.ready()) {
			let partido = Collections.Partidos.findOne(idPartido),
				partidoStartTime = moment(partido.startedAt),
				eventsArray = [],
				subEventosPartido = instance.subscribe('simplePublish', 'EventosPartido', {idPartido},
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
				),
				subEquipos = instance.subscribe('simplePublish', 'Users',{_id:{$in:[partido.idEquipoHome,partido.idEquipoAway]}}),
				subEventos = instance.subscribe('simplePublish', 'Eventos', { idDeporte: partido.liga.idDeporte })
				instance.partido = new ReactiveField(partido)
			if (instance.subscriptionsReady()) {
				let eventosPartido = Collections.EventosPartido.find({ idPartido, tipoEvento: { $exists: false } }, { sort: { tiempo: 1 } }).fetch()

				for (let evento of eventosPartido) {
					let eventoObj = {},
						eventoRelacionado = Collections.Eventos.findOne(evento.idEvento)
						tiempo = `${evento.tiempo}'`,
						eventName = eventoRelacionado.displayName,
						eventoString = `${eventName}. ${evento.redaccionSecundaria}`,
						imagen = null
						if (eventoRelacionado.imagen) {
							imagen = eventoRelacionado.imagen.secure_url 

						}
					if (evento.idEquipo) {
						let nombreEquipo = `<span class="bold">${Meteor.users.findOne(evento.idEquipo).profile.name}.</span>`
						eventoString = `${eventName}. ${nombreEquipo} ${evento.redaccionSecundaria}`
					}
					eventoObj._id = evento._id
					eventoObj.minuto = tiempo
					eventoObj.imagen = imagen
					eventoObj.descripcion = eventoString
					eventsArray.push(eventoObj)
				}
				instance.eventos.set(eventsArray)
			}
		}
	})
})

Template.eventCrono.onRendered(function () {
	const instance = this
	removeExtraStyles('eventCrono')
})
