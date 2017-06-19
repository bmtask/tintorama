import Tabular from 'meteor/aldeed:tabular';
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema";

export const Partidos = Collections.Partidos = new Mongo.Collection('Partidos')

Schemas.Partido = new SimpleSchema([
	schemaSetup,
	{
		idJuegoEspecial: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Tipo de partido",
					firstOption: false,
					selector: "js-equipo-home",
					options () {
						let opts = [
							{
								label: "Escoger tipo de partido",
								value: "",
								disabled: true,
							},
							{
								label: "Temporada Regular",
								value: 0
							},
						],
						vals = Collections.JuegosEspeciales.find({}, {}).fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
		jornada:{
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Jornada",
					placeholder: "Numero Jornada",
					aN: {
						minimumValue: "0",
						maximumValue: "999",
						digitGroupSeparator: "",
					},
				},
			},
		},
		idEquipoHome: {
			type: String,
			custom () {
				if (Meteor.isClient && this.isSet) {
					let away = this.field('idEquipoAway')
					if (away.isSet && this.value === away.value) {
						return "Valores no pueden ser iguales"
					} else {
						return true
					}
				}
			},
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Equipo Local",
					firstOption: false,
					selector: "js-equipo-home",
					// options () {
					// 	let opts = [
					// 		{
					// 			label: "Escoger Equipo Local",
					// 			value: "",
					// 			disabled: true
					// 		},
					// 	],
					// 	vals = Meteor.users.find({
					// 		roles		: {
					// 			$in: ['equipo'],
					// 		}
					// 	}, {}).fetch()
					// 	vals.map(i => {
					// 		opts.push({ value: i._id, label: i.profile.name })
					// 	})
					// 	return opts
					// },
				},
			},
		},
		idEquipoAway: {
			type: String,
			custom () {
				if (Meteor.isClient && this.isSet) {
					let home = this.field('idEquipoHome')
					if (home.isSet && this.value === home.value) {
						return "Valores no pueden ser iguales"
					} else {
						return true
					}
				}
			},
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Equipo Visitante",
					firstOption: false,
					selector: "js-equipo-away",
					// options () {
					// 	let opts = [
					// 		{
					// 			label: "Escoger Equipo Visitante",
					// 			value: "",
					// 			disabled: true
					// 		},
					// 	],
					// 	vals = Meteor.users.find({
					// 		roles		: {
					// 			$in: ['equipo'],
					// 		}
					// 	}, {}).fetch()
					// 	vals.map(i => {
					// 		opts.push({ value: i._id, label: i.profile.name })
					// 	})
					// 	return opts
					// },
				},
			},
		},
		fechaPartido: {
		 	type: Date,
		 	autoform: {
		 		label: false,
		 		afFieldInput: {
		 			type: "dateTimeProyecto",
		 			inputTitle: "Fecha del Partido",
		 			placeholder: "Fecha del Partido",
		 			picker: {},
		 		},
		 	},
		},
		idVisor: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Visor",
					firstOption: false,
					selector: "js-equipo-away",
					// options () {
					// 	let opts = [
					// 		{
					// 			label: "Escoger Visor del Partido",
					// 			value: "",
					// 			disabled: true
					// 		},
					// 	],
					// 	vals = Meteor.users.find({
					// 		roles		: {
					// 			$in: ['visor'],
					// 		}
					// 	}, {}).fetch()
					// 	vals.map(i => {
					// 		opts.push({ value: i._id, label: i.profile.name })
					// 	})
					// 	return opts
					// },
				},
			},
		},
		arbitro: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Árbitro",
					placeholder: "Escribir el Árbitro del Partido",
				},
			},
		},
		idTorneo: {
			type: String,
		},
		especial: {
			type: Boolean,
			optional:true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "checkBoxProyecto",
					btnTitle: "Especial",
					border: true,
				}
			},
		},
		estado: {
			type: Number,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			}
		},
		lugar: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Lugar",
					placeholder: "Escribir el Lugar del Partido",
				},
			},
		},

	},
])

Schemas.PartidoResumen = new SimpleSchema([
	schemaSetup,{
		resumen: {
			type: String,
			optional:true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textareaWYSIWYGProyecto",
					inputTitle: "Resumen",
				}
			},
		},
	}
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormPartido: transformHook(autoFormHook('Partidos', 'Partido'), 'method', function (method, doc) {
			doc.idJuegoEspecial = Number(doc.idJuegoEspecial)
			doc.idTorneo=FlowRouter.getParam("id");
			if (doc.idJuegoEspecial !== 0) {
				doc.especial=true;
			} else {
				doc.especial=false;
			}
			doc.estado = 0
			return doc
		}),
		autoFormPartidoResumen: transformHook(autoFormHook('Partidos', 'PartidoResumen'), 'method', function (method, doc) {
			return doc
		}),
	})
}

TabularTables.Partidos = new Tabular.Table({
	name		: "Partidos",
	collection	: Collections.Partidos,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "_id",
			title: "ID",
		},
		{
			data: "especial",
			title: "Tipo de Juego",
			render (val, type, doc) {
				return (!val) ? "Temporada Regular" : "Partido Especial"
			},
		},
		{
			data: "jornada",
			title: "Jornada/Especial",
			render (val, type, doc) {
				return (!doc.especial) ? val : doc.idJuegoEspecial
			},
		},
		{
			data: "arbitro",
			title: "Arbitro",
		},
		{
			data: "equipoLocal.profile.name",
			title: "Local",
		},
		{
			data: "equipoVisitante.profile.name",
			title: "Visitante",
		},
		{
			data:"lugar",
			title:"Lugar"
		},
		/*{
			data: "_id",
			title: "Lugar",
			render (val, type, doc) {
				return (val === doc.idEquipoHome) ? doc.equipoLocal.name : doc.equipoVisitante.name
			},
		},*/
		{
			data: "fechaPartido",
			title: "Fecha",
			render (val, type, doc) {
				return moment(val).format('DD/MMM/YYYY')
			},
		},
		{
			data: "fechaPartido",
			title: "Hora",
			render (val, type, doc) {
				return moment(val).format('hh:mm a')
			},
		},
		{
			data	: "this",
			title	: "Detalle",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				return {
					self,
					data: {
						iconType	: true,
						icon		: "open_in_new",
						selector	: "js-detalle-partido color-detail-icon-text",
						style		: "font-size: 30px;"
					}
				}
			},
		},
		{
			data: "this",
			title: "Eliminar",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				return {
					self,
					data: {
						iconType	: true,
						icon		: "cancel",
						selector	: "js-eliminar-torneo-partidos color-table-delete",
						style		: "font-size: 32px;",
					},
				}
			},
		},
	],
	extraFields	: ['idTorneo'],
	joins		: [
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
	],
})

TabularTables.PartidosVisor = new Tabular.Table({
	name		: "PartidosVisor",
	collection	: Collections.Partidos,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "_id",
			title: "ID",
		},
		{
			data: "division.nombre",
			title: "Local",
		},
		{
			data: "equipoLocal.profile.name",
			title: "Local",
		},
		{
			data: "equipoVisitante.profile.name",
			title: "Visitante",
		},
		{
			data: "fechaPartido",
			title: "Fecha",
			render (val, type, doc) {
				return moment(val).format('DD/MMM/YYYY')
			},
		},
		{
			data: "fechaPartido",
			title: "Hora",
			render (val, type, doc) {
				return moment(val).format('hh:mm a')
			},
		},
		{
			data: "_id",
			title: "Ver Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-partido",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	extraFields	: ['idTorneo'],
	joins		: [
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
			from			: "Divisiones",
			localField		: "equipoLocal.idDivision",
			foreignField	: "_id",
			as				: "division",
			unwind			: true,
		},
	],
})
