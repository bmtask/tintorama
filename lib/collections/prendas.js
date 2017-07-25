import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema"

Collections.Prendas = new Mongo.Collection('Prendas')
Collections.Servicios = new Mongo.Collection('Servicios')

//PRENDAS
Schemas.Prenda = new SimpleSchema([
	schemaSetup,
	{
		idCategoria: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Categoria",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Seleccionar Opción",
									value: "",
									disabled: true
								},
							],
							vals = Collections.Categorias.find().fetch()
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
					placeholder: "Ingresar Nombre",
				},
			},
		},
		cantidad: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Cantidad",
					placeholder: "Indicar cantidad de prendas",
					aN: {
						allowDecimalPadding: false,
						minimumValue: "1",
						digitGroupSeparator: "",
					},
				},
			},
		},
		precio: {
			type: Number,
			decimal: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Precio",
					placeholder: "Ingresar Precio",
					aN: {
						currencySymbol:"$",
						minimumValue: "0.00",
						digitGroupSeparator: "",
					},
				},
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormPrenda: autoFormHook('Prendas', 'Prenda')
	})
}

TabularTables.Prendas = new Tabular.Table({
	name		: "Prendas",
	collection	: Collections.Prendas,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "categoria.sigla",
			title: "Categoria",
		},
		{
			data: "nombre",
			title: "Prenda",
		},
		{
			data: "cantidad",
			title: "Cantidad",
			searchable: false,
		},
		{
			data: "precio",
			title: "Precio",
			searchable: false,
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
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
						selector: "js-editar-prenda",
						color: "color-detail-icon-text"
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
						selector: "js-eliminar-prenda-modal",
						color: "js-modal-prenda-tabular-edit"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Categorias",
			localField		: "idCategoria",
			foreignField	: "_id",
			as				: "categoria",
			unwind			: true,
		},
	],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[0, 'asc'],
		[1, 'asc'],
	],
})

//SERVICIOS
Schemas.Servicio = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Ingresar nombre del servicio",
				},
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormServicio: autoFormHook('Servicios', 'Servicio')
	})
}

TabularTables.Servicios = new Tabular.Table({
	name		: "Servicios",
	collection	: Collections.Servicios,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "nombre",
			title: "Servicio",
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
						selector: "js-editar-servicio",
						color: "color-detail-icon-text"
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
