import { Collections } from "/lib/collections/schema"

Template.cardDetallePartido.onCreated(function () {
    const instance = this
    instance.partido = new ReactiveVar()
    let idPartido = instance.data.idPartido,
        joins = [
            {
                from			: "users",
                localField		: "idEquipoHome",
                foreignField	: "_id",
                as				: "equipoLocal",
                unwind			: true,
            },
            {
                from			: "users",
                localField		: "idEquipoAway",
                foreignField	: "_id",
                as				: "equipoVisitante",
                unwind			: true,
            },
            {
                from			: "users",
                localField		: "idVisor",
                foreignField	: "_id",
                as				: "visor",
                unwind			: true,
            },
            {
                from			: "Torneos",
                localField		: "idTorneo",
                foreignField	: "_id",
                as				: "torneo",
                unwind			: true,
            },
            {
                from			: "Divisiones",
                localField		: "torneo.idDivision",
                foreignField	: "_id",
                as				: "division",
                unwind			: true,
            },
            {
                from			: "JuegosEspeciales",
                localField		: "idJuegoEspecial",
                foreignField	: "_id",
                as				: "juegoEspecial",
                unwind			: true,
            },
        ]
        instance.autorun(computation => {
            let subPartido = instance.subscribe('simplePublish', 'Partidos', {_id:idPartido},{},joins)
            if (subPartido.ready()) {
                instance.partido.set(Collections.Partidos.findOne())
            }
        })
})
