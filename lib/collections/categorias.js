import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.Categorias = new Mongo.Collection('Categorias')

Schemas.Categoria = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			optional: false,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Ingresar nombre de categoria",
				},
			},
		},
		sigla: {
			type: String,
			optional: false,
			max: 3,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Sigla",
					placeholder: "Máximo 3 caracteres",
				},
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormCategoria: transformHook(afHook('Categorias', 'Categoria'), ['method','method-update'], function (method, doc) {
			switch (method) {
				case 'method':
				if (doc.sigla == undefined) {
			 		doc.sigla = false
			 		return doc
				}else {
					doc.sigla = doc.sigla.toUpperCase()
					let Call = Collections.Categorias.find({}).fetch({})
					for (let rem of Call) {
						if (doc.sigla == rem.sigla) {
							doc.sigla = false
						}
					}
					return doc
				}
				break;
				case 'method-update':
				if(doc.$set.sigla == undefined){
			 		doc.$set.sigla = false
			 		return doc
			 	}else {
					doc.$set.sigla = doc.$set.sigla.toUpperCase()
					return doc
			 	}
					break;
			}
		}),
	})
}

TabularTables.Categorias = new Tabular.Table({
	name		: "Categorias",
	collection	: Collections.Categorias,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "sigla",
			title: "Sigla",
		},
		{
			data: "nombre",
			title: "Categoria",
		},
		{
			data: "_id",
			title: "Editar",
			searchable: false,
			orderable: false,
			tmpl: Meteor.isClient && Template.tabularEditButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-editar-categoria color-edit-icon-text",
						color: "color-edit-icon-text"
					},
				}
			},
		},
		{
			data: "_id",
			title: "Eliminar",
			searchable: false,
			orderable: false,
			tmpl: Meteor.isClient && Template.tabularDeleteButton2,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-eliminar-categoria-modal",
						color: "js-modal-categoria-tabular-edit"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[0, 'asc'],
	],
})
