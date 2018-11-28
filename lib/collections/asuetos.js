import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.Asuetos = new Mongo.Collection('Asuetos')

Schemas.Asueto = new SimpleSchema([
	schemaSetup,
	{
		fecha : {
			type: Date,
			autoform: {
				label: false,
				afFieldInput: {
					type: "dateTimeProyecto",
					inputTitle: "Fecha",
					placeholder: "dd/mm/yy",
					picker : {},
				},
			},
		},
		razon: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Razon",
					placeholder: "Ingresar descripcion del asueto",
				},
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormAsueto: afHook('Asuetos', 'Asueto')
	})
}

TabularTables.Asuetos = new Tabular.Table({
	name		: "Asuetos",
	collection	: Collections.Asuetos,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "fecha",
			title: "Fecha",
			render(val,type,doc) {
				return moment(val).format("D-MMM-YYYY")
			},
		},
		{
			data: "razon",
			title: "Descripcion",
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
						selector: "js-editar-asueto color-edit-icon-text",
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
						selector: "js-eliminar-asueto-modal",
						color: "js-modal-asueto-tabular-edit"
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
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})
