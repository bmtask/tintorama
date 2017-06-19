import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema"

Collections.Torneos = new Mongo.Collection('Torneos')

Schemas.Torneos = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre del Torneo",
				},
			},
		},
		bloqueado: {
			type: Boolean,
			optional: true,
			autoform: {
				label: false,
				hidden: true,
			},
		},
		idLiga: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Liga",
					firstOption: false,
					selector: "js-liga-torneo",
					options () {
						let opts = [
							{
								label: "Escoger Liga",
								value: "",
								disabled: true
							},
						],
						vals = Collections.Ligas.find({}, { sort: { nombre: 1 } }).fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
		idDivision: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Divisón",
					selector: "js-division-torneo",
					firstOption: false,
					options () {
						let opts = [
							{
								label: "Escoger División",
								value: "",
								disabled: true
							},
						],
						vals = Collections.Divisiones.find({}, { sort: { nombre: 1 } }).fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
		equipos:{
			type: Object,
			optional: true,
			autoform: {
				label: false,
				hidden: true,
			},
		},
		vigente: {
			type: Boolean,
			autoform: {
				label: false,
				afFieldInput: {
					type: "checkBoxProyecto",
					inputTitle: "Vigente",
				},
			},
		},
	},
])

Schemas.TorneosEnLiga = new SimpleSchema(__.assignIn(
	__.clone(Schemas.Torneos._schema),
	{
		idLiga: {
			type: String,
			optional: true,
		},
	}
))

Schemas.EquiposEnTorneo = new SimpleSchema([
	schemaSetup,
	{
		equipos: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Equipo",
					firstOption: false,
					// options () {
					// 	let opts = [
					// 		{
					// 			label: "Escoger Equipo",
					// 			value: "",
					// 			disabled: true
					// 		},
					// 	],
					// 	vals = Collections.Users.find({ roles: { $in: ['equipo'] } }, { sort: { "profile.name": 1 } }).fetch()
					// 	vals.map(i => {
					// 		opts.push({ value: i._id, label: i.profile.name })
					// 	})
					// 	return opts
					// },
				},
			},
		},
		id: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				hidden: true,
			}
		}
	}
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormTorneo: transformHook(autoFormHook('Torneos', 'Torneos'), 'method', function (method, doc) {
			if (isRole('liga')) {
				doc.idLiga = Meteor.user().idLiga
			}
			doc.bloqueado = false
			return doc
		}),
		autoFormUpdateTorneo	: autoFormHook('Torneos', 'TorneosEnLiga'),
		autoFormEquipoEnTorneo	: transformHook(autoFormHook('Torneos', 'EquiposEnTorneo'), 'method', function (method, doc) {
			//doc.modifier = "$addToSet"
			doc.id = FlowRouter.getParam('id')
			return doc
		}),
	})
}

TabularTables.Torneos = new Tabular.Table({
	name		: "Torneos",
	collection	: Collections.Torneos,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data	: "_id",
			title	: "ID",
		},
		{
			data	: "nombre",
			title	: "Nombre",
		},
		{
			data	: "division.nombre",
			title	: "División",
		},
		{
			data	: "vigente",
			title	: "Vigente",
			render (val, type, doc) {
				return (!val) ? "Terminado" : "En Curso"
			}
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
						selector	: "js-detalle-torneo color-detail-icon-text",
						style		: "font-size: 30px;"
					}
				}
			},
		},
		{
			data	: "bloqueado",
			title	: "Bloquear",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				const data = {
					iconType: false,
					style: "font-size: 24px;"
				}
				if (!self.bloqueado) {
					data.icon = "unlock-alt"
					data.selector = "js-bloquear-torneo color-unblock-text"
				} else {
					data.icon = "lock"
					data.selector = "js-desbloquear-torneo color-block-text"
				}
				return { self, data }
			},
		},
	],
	joins		: [
		{
			from			: "Divisiones",
			localField		: "idDivision",
			foreignField	: "_id",
			as				: "division",
			unwind			: true,
		},
	],
	selector (uId) {
		const user = Meteor.users.findOne({ _id: uId })
		if (!user.idLiga) {
			return {}
		} else {
			return {
				idLiga: user.idLiga,
			}
		}
	},
})
