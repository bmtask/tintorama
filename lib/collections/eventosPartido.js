import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema"

Collections.EventosPartido = new Mongo.Collection('EventosPartido')

Schemas.EventosPartido = new SimpleSchema([
	schemaSetup,
	{
		idEvento: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Evento",
					firstOption: false,
				},
			},
		},
		idPartido: {
			type: String,
			autoform: {
				label: false,
			},
		},
		idEquipo: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Equipo",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Escoger Equipo",
									value: "",
									disabled: true
								},
							],
							vals = Meteor.users.find({
								roles		: {
									$in: ['equipo'],
								}
							}, {}).fetch()
							vals.map(i => {
								opts.push({ value: i._id, label: i.profile.name })
							})
							return opts
					},
				},
			},
		},
		tiempo: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Tiempo",
					placeholder: "Minuto'",
					aN: {
						minimumValue: "0",
						maximumValue: "999",
						digitGroupSeparator: "",
					},
				},
			},
		},
		redaccionSecundaria: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textareaProyecto",
					inputTitle: "Redacción Adicional al Evento",
					placeholder: "Escribir resumen",
				},
			},
		},
	}
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormEventosPartido: transformHook(autoFormHook('EventosPartido', 'EventosPartido'), 'method', function (method, doc) {
			doc.idPartido=FlowRouter.getParam("pId");
			return doc;
		})
	})
}

TabularTables.EventosPartido = new Tabular.Table({
	name		: "EventosPartido",
	collection	: Collections.EventosPartido,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "tiempo",
			title: "Tiempo",
			render (val, type, doc) {
				return val+"'";
			},
		},
		{
			data: "evento.nombre",
			title: "Nombre Identificador",
		},
		{
			data: "evento.puntuacion",
			title: "Puntuación",
		},
		{
			data: "equipo.profile.name",
			title: "Equipo",
			render (val, type, doc) {
				return val || 0
			},
		},
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				return {
					self,
					data: {
						iconType	: true,
						icon		: "border_color",
						selector	: "js-evento-partido-edit proyecto-dark-blue-2-text",
					},
				}
			},
		},
		{
			data: "_id",
			title: "Eliminar",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				return {
					self,
					data: {
						iconType	: true,
						icon		: "cancel",
						selector	: "js-evento-partido-eliminar proyecto-red-text",
						style		: "font-size: 32px;",
					},
				}
			},
		},
	],
	joins		: [
		{
			from			: "Eventos",
			localField		: "idEvento",
			foreignField	: "_id",
			as				: "evento",
			unwind			: true,
		},
		{
			from			: "users",
			localField		: "idEquipo",
			foreignField	: "_id",
			as				: "equipo",
			unwind			: true,
		},
	],
	extraFields	: ["idEquipo","idEvento"],
	selector (uId) {
		return {
			tipoEvento: { $exists: false }
		}
	},
})
