import { Collections } from "/lib/collections/schema"

Template.eventsTimeline.onCreated(function () {
    const instance = this
    let idPartido = instance.data.idPartido
    instance.eventos = new ReactiveVar()
    instance.partidoStarted = new ReactiveVar(false)
    instance.partidoFinished = new ReactiveVar(false)
    instance.firstEventTimeBreak = new ReactiveVar(false)
    instance.lastEventTimeBreak = new ReactiveVar(false)

    instance.autorun(computation => {
        let subPartido = instance.subscribe('simplePublish', 'Partidos', { _id: idPartido }, {}, [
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
		if (subPartido.ready()) {
			let partido = Collections.Partidos.findOne(),
				partidoStartTime = partido.startedAt,
				partidoFinishTime = partido.finishedAt,
				eventsArray = []
				subEventosPartido = instance.subscribe('simplePublish', 'EventosPartido', { idPartido, tipoEvento: { $exists: false } },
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
				subEventos = instance.subscribe('simplePublish', 'Eventos', { idDeporte: partido.liga.idDeporte })
			if (instance.subscriptionsReady()) {
				if (partidoStartTime) {
					let eventosPartido = Collections.EventosPartido.find({ idPartido, tipoEvento: { $exists: false } }, { sort: { tiempo: 1 } }).fetch()
					for (let evento of eventosPartido) {
						let eventoObj = {},
							eventoRelacionado = Collections.Eventos.findOne(evento.idEvento),
							tiempo = `${evento.tiempo}'`,
							imagen = null,
							eventName = eventoRelacionado.displayName,
							tipo,
							color
						if (eventoRelacionado.imagen) {
							imagen = eventoRelacionado.imagen.secure_url
						}
						if (eventoRelacionado.evento) {
							tipo='neutral'
						}
						if (eventoRelacionado.timeBreak) {
							tipo='timeBreak'
						}
						if (evento.idEquipo) {
							if (evento.idEquipo === partido.idEquipoHome) {
								tipo='home'
							}
							else {
								tipo='away'
							}
						}
						if (eventoRelacionado.eventColor) {
							color=eventoRelacionado.eventColor
						}
						eventoObj._id = evento._id
						eventoObj.tipo = tipo
						eventoObj.minuto = tiempo
						eventoObj.imagen = imagen
						eventoObj.descripcion = eventName
						eventoObj.color = color
						eventsArray.push(eventoObj)
					}

					let firstElement = eventsArray[0],
						lastElement = eventsArray[eventsArray.length-1]
					if (firstElement && (firstElement.tipo === "timeBreak" || firstElement.tipo === "neutral")) {
						instance.firstEventTimeBreak.set(true)
					}
					if (lastElement && (lastElement.tipo === "timeBreak" || lastElement.tipo === "neutral")) {
						instance.lastEventTimeBreak.set(true)
					}
					instance.eventos.set(eventsArray)

					instance.partidoStarted.set(true)
				}
				if (partidoFinishTime) {
					instance.partidoFinished.set(true)
				}

			}
		}
    })
})

Template.eventTime.onRendered(function () {
    const instance = this
    removeExtraStyles('eventTime')
})
