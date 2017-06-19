import { Collections } from "/lib/collections/schema"

Template.estadisticasPartido.onCreated(function () {
	const instance = this
	instance.equipoCasa = new ReactiveVar()
	instance.equipoVisita = new ReactiveVar()
	instance.estadisticas = new ReactiveVar()
	let idPartido = instance.data.idPartido
	
	instance.autorun(computation => {
		let subEventos = instance.subscribe('simplePublish', 'EventosPartido',{idPartido})
		if (subEventos.ready()) {
			Meteor.call('fetchMatchStatistics', idPartido, (e,r) => {
				if (e) {
					Materialize.toast('Error', 2000, 'red')
				}
				else {
					instance.equipoCasa.set(r.equipoCasaObj)
					instance.equipoVisita.set(r.equipoVisitaObj)
					instance.estadisticas.set(r.eventosArray)
				}
			})
		}
	})
})
