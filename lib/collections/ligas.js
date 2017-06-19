import Tabular from 'meteor/aldeed:tabular';
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook } from "./schema";

Collections.Ligas = new Mongo.Collection('Ligas')

Schemas.Liga = new SimpleSchema([
	schemaSetup,
	{
		idDeporte: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Deporte",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Seleccionar Opción",
									value: "",
									disabled: true
								},
							],
							vals = Collections.Deportes.find().fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				}
			}
		},
		contacto: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Contacto",
					placeholder: "Nombre",
				}
			}
		},
		telefono: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Teléfono",
					placeholder: "Teléfono",
				}
			}
		},
		imagen: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "imageProyecto",
					btnTitle: "Adjuntar Imagen",
					border: true,
				}
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormInsertLiga: autoFormImageHook('Ligas', 'Liga'),
	})
}

TabularTables.Ligas = new Tabular.Table({
	name: "Ligas",
	collection: Collections["Ligas"],
	columns: [
		{
			data: "nombre",
			title: "Nombre",
		},
		{
			data: "contacto",
			title: "Contacto",
		},
		{
			data: "telefono",
			title: "Telefono",
		},
		{
			data: "imagen",
			title: "Escudo",
			tmpl: Meteor.isClient && Template.tabularImagenes,
			tmplContext (self) {
				const data = {}
				if (self.imagen) {
					data.img = self.imagen.url
				}
				return { self, data }
			},
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-liga-detalle",
						color: "color-detail-icon-text",
					}
				}
			},
		},
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularEditButtondata,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-modal-ligas-tabular-edit",
						color: "color-detail-icon-text",
					},
				}
			},
		},
	],
	responsive: true,
	autoWidth: false,
	extraFields: [
		"idDeporte",
	],
})
