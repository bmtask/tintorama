import { Collections } from "/lib/collections/schema"
Template.partido.onCreated(function () {
    const instance = this
    let idPartido = instance.data.idPartido
    instance.casa = new ReactiveVar()
    instance.visita = new ReactiveVar()
    instance.estado = new ReactiveVar()
    instance.estadoTitle = new ReactiveVar()
    instance.dates = new ReactiveDict()
    instance.autorun(computation => {
        let subEventosPartido = instance.subscribe('simplePublish', 'EventosPartido',{idPartido})

        if (instance.subscriptionsReady()) {
            let partido = Collections.Partidos.findOne(idPartido),
                equipoCasa = Meteor.users.findOne(partido.idEquipoHome),
                equipoVisita = Meteor.users.findOne(partido.idEquipoAway),
                fechaPartido = partido.fechaPartido,
                horaPartido = partido.fechaPartido,
                estado = partido.estado,
				lugarPartido = partido.lugar,
                equipoCasaObj = {},
                equipoVisitaObj = {},
                partidoInfoObj = {}

                equipoCasaObj.nombre = equipoCasa.profile.name
                equipoCasaObj.imagen = equipoCasa.imagen.secure_url

                equipoVisitaObj.nombre = equipoVisita.profile.name
                equipoVisitaObj.imagen = equipoVisita.imagen.secure_url

                partidoInfoObj.estado = estado
                partidoInfoObj.fecha = fechaPartido
                partidoInfoObj.hora = horaPartido
				partidoInfoObj.lugar = lugarPartido

                if (estado) {
                    let eventosEquipoCasa = Collections.EventosPartido.find({idPartido,idEquipo:partido.idEquipoHome}).fetch(),
                        eventosEquipoVisita = Collections.EventosPartido.find({idPartido,idEquipo:partido.idEquipoAway}).fetch(),
                        puntajeEquipoCasa = 0,
                        puntajeEquipoVisita = 0,
                        estadoTitle

                        for (let i of eventosEquipoCasa) {
							let evento = Collections.Eventos.findOne(i.idEvento)
							if (evento.anotacion) {
								puntajeEquipoCasa += evento.puntuacion
							}
                        }

                        for (let i of eventosEquipoVisita) {
							let evento = Collections.Eventos.findOne(i.idEvento)
							if (evento.anotacion) {
								puntajeEquipoVisita += evento.puntuacion
							}
                        }

                        equipoCasaObj.puntaje = puntajeEquipoCasa
                        equipoVisitaObj.puntaje = puntajeEquipoVisita

                        switch (estado) {
                            case 1:
                            estadoTitle = 'EN CURSO'
                            break;
                            case 2:
                            estadoTitle = 'FINAL'
                            break;
                            default:

                        }

                        partidoInfoObj.estadoTitle = estadoTitle
                }
                instance.casa.set( equipoCasaObj)
                instance.visita.set( equipoVisitaObj)
                instance.estado.set(partidoInfoObj.estado)
                instance.dates.set('time', moment(partidoInfoObj.hora).format('h:mm a'))
                instance.dates.set('mobileDate', moment(partidoInfoObj.fecha).format('MMM D'))
                instance.dates.set('tabletDate', moment(partidoInfoObj.fecha).format('dddd[,] D [de] MMM'))
                instance.estadoTitle.set(partidoInfoObj.estadoTitle)
        }
    })

})

Template.partido.onRendered(function () {
    const instance = this
    removeExtraStyles('partido')
})
