import { Collections } from "/lib/collections/schema"

Meteor.methods({
	fetchMatchStatistics (idPartido) {
		check(idPartido, String)
		let partido = Collections.Partidos.findOne(idPartido),
			equipoCasa = Meteor.users.findOne(partido.idEquipoHome),
			equipoVisita = Meteor.users.findOne(partido.idEquipoAway),
			equipoCasaObj = {},
			equipoVisitaObj = {},
			eventosArray = []
		
			equipoCasaObj.nombre = equipoCasa.profile.name
			equipoCasaObj.imagen = equipoCasa.imagen.secure_url
		
			equipoVisitaObj.nombre = equipoVisita.profile.name
			equipoVisitaObj.imagen = equipoVisita.imagen.secure_url
		
			let eventosPartido = Collections.EventosPartido.find({ idPartido, tipoEvento: { $exists: false } }).fetch()
		
			for (let i of eventosPartido) {
				let eventoRelacionado = Collections.Eventos.findOne(i.idEvento)
				if (!eventoRelacionado.evento && !eventoRelacionado.timeBreak) {
					let eventoInArrayIndex = eventosArray.findIndex(k=>k.evento===eventoRelacionado.displayName),
						equipoEvento = i.idEquipo
					if (eventoInArrayIndex>=0) {
						if (equipoEvento === partido.idEquipoHome) {
							eventosArray[eventoInArrayIndex].home++
						}
						else {
							eventosArray[eventoInArrayIndex].away++
						}
					}
					else {
						let eventObj = {
							home:0,
							evento:eventoRelacionado.displayName,
							away:0
						}
						if (equipoEvento === partido.idEquipoHome) {
							eventObj.home++
						}
						else {
							eventObj.away++
						}
						eventosArray.push(eventObj)
					}
				}
			}
		// let equipoCasaObj={nombre:'Andoni Dream Team', imagen:"/Escudos/badge2.png"},
		// 	equipoVisitaObj={nombre:'Nany MUUUY FEO', imagen:"/Escudos/badge1.png"},
		// 	eventosArray=[
		// 		{home:0,evento:'Pelea',away:5},
		// 		{home:30,evento:'Gol',away:0},
		// 		{home:0,evento:'Autogol',away:30},
		// 		{home:0,evento:'Fuera de Lugar',away:30},
		// 		{home:0,evento:'Faltas',away:30},
		// 	]

		return {equipoCasaObj,equipoVisitaObj,eventosArray}
	},
	eliminarPartido(_id){
		check(_id,String);
		return Collections.Partidos.remove(_id);
	},
	eliminarEventoPartido(idPartido,idEventoPartido){
		check(idPartido,String);
		check(idEventoPartido,String);
		return Collections.EventosPartido.remove(idEventoPartido);
	},
	agregarInicioFin (_id, evento) {
		check(_id, String)
		check(evento, String)
		let ins = Collections.EventosPartido.insert({
			idPartido: _id,
			tipoEvento: evento,
		})
		if (ins) {
			const obj = { $set: {} }
			switch (evento) {
				case "INICIO":
					obj.$set.startedAt = new Date()
					obj.$set.estado = 1
				break;
				case "FIN":
					obj.$set.finishedAt = new Date()
					obj.$set.estado = 2
				break;
			}
			return Collections.Partidos.update({ _id }, obj)
		}
	},
})
