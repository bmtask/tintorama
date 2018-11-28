import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.Clientes = new Mongo.Collection('Clientes')

Schemas.Cliente = new SimpleSchema([
	schemaSetup,
	{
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
		apellido: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Apellido",
					placeholder: "Ingresar Apellido",
				},
			},
		},
		telefono: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Teléfono",
					placeholder: "Ingresar Teléfono",
					aN: {
						allowDecimalPadding: false,
						minimumValue: "0",
						digitGroupSeparator: "",
					},
				},
			},
		},
		correo: {
			type: String,
			optional: true,
			regEx: SimpleSchema.RegEx.Email,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Correo",
					placeholder: "Ingresar Correo Electronico",
				}
			}
		},
		rfc: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "RFC",
					placeholder: "Ingresar RFC",
				},
			},
		},
		razonSocial: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Razón Social",
					placeholder: "Ingresar Razón Social",
				},
			},
		},
		nombreComercial: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre Comercial",
					placeholder: "Ingresar Nombre Comercial",
				},
			},
		},
		calle: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Calle",
					placeholder: "Ingresar Calle",
				},
			},
		},
		colonia: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Colonia",
					placeholder: "Ingresar Colonia",
				},
			},
		},
		chofer: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Chofer",
					placeholder: "Ingresar Chofer",
				},
			},
		},
		numeroExterior: {
			type: Number,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Número Exterior",
					placeholder: "Ingresar Número Exterior",
					aN: {
						allowDecimalPadding: false,
						digitGroupSeparator: "",
					},
				},
			},
		},
		numeroInterior: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Número Interior",
					placeholder: "Ingresar Número Interior",
					aN: {
						allowDecimalPadding: false,
						digitGroupSeparator: "",
					},
				},
			},
		},
		municipio: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Municipio",
					placeholder: "Ingresar Municipio",
				},
			},
		},
		estado: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Estado",
					placeholder: "Ingresar Estado",
				},
			},
		},
		codigoPostal: {
			type: Number,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Codigo Postal",
					placeholder: "Ingresar Codigo Postal",
					aN: {
						allowDecimalPadding: false,
						// minimumValue: "10000",
						digitGroupSeparator: "",
					},
				},
			},
		},
		// pais: {
		// 	type: String,
		// 	optional: true,
		// 	autoform: {
		// 		label: false,
		// 		afFieldInput: {
		// 			type: "textProyecto",
		// 			inputTitle: "Pais",
		// 			placeholder: "Ingresar Pais",
		// 		},
		// 	},
		// },
		nota: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textareaProyecto",
					inputTitle: "Nota",
					placeholder: "Ingresar Nota",
				},
			},
		},
		numeroCliente: {
			type: Number,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			}
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormCliente: transformHook(afHook('Clientes', 'Cliente'), 'method', function (method, doc) {
			doc.numeroCliente = parseInt(Collections.Clientes.find().count() + 1)
			return doc
		}),
	})
}

TabularTables.Clientes = new Tabular.Table({
	name		: "Clientes",
	collection	: Collections.Clientes,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "numeroCliente",
			title: "No. de Cliente",
		},
		{
			data: "nombre",
			title: "Nombre",
			render (val, type, doc) {
				return `${val} ${doc.apellido}`
			},
			orderable: false,
		},
		{
			data: "colonia",
			title: "Colonia",
		},
		{
			data: "telefono",
			title: "Teléfono",
			orderable: false,
		},
		{
			data: "chofer",
			title: "Chofer",
		},
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				return {
					self,
					data: {
						iconType: true,
						selector: "js-edit-cliente color-edit-icon-text",
						icon: "border_color",
					}
				}
			},
			orderable: false,
			searchable: false,
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-cliente",
						color: "color-detail-icon-text"
					},
				}
			},
		},
		{
			data: "createdAt",
			title: "created",
			visible: false,
			searchable: false,
		},
		{
			data: "apellido",
			title: "apellido",
			orderable: false,
			visible: false,
		},
	],
	extraFields	: [],
	joins		: [],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[6, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.buscarClientes = new Tabular.Table({
	keys: {
		className: 'highlight'
    },
	name		: "buscarClientes",
	collection	: Collections.Clientes,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "numeroCliente",
			title: "No. de Cliente",
		},
		{
			data: "nombre",
			title: "Nombre",
			render (val, type, doc) {
				return `${val} ${doc.apellido}`
			},
			orderable: true,
		},
		{
			data: "colonia",
			title: "Colonia",
		},
		{
			data: "telefono",
			title: "Teléfono",
			orderable: false,
		},
		{
			data: "_id",
			title: "Seleccionar",
			tmpl: Meteor.isClient && Template.tabularCheck,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-seleccionar-cliente",
						color: "color-detail-icon-text"
					},
				}
			},
		},
		{
			data: "createdAt",
			title: "created",
			visible: false,
			searchable: false,
		},
		{
			data: "apellido",
			title: "apellido",
			orderable: false,
			visible: false,
		},
		{
			data: "colonia",
			title: "colonia",
			orderable: false,
			visible: false,
		},
	],
	extraFields	: [],
	joins		: [],
	selector (uId) {
		return {}
	},
	order: [
		[1, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.AdeudoClientes = new Tabular.Table({
	name		: "AdeudoClientes",
	collection	: Collections.Clientes,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "numeroCliente",
			title: "No. de Cliente",
		},
		{
			data: "nombre",
			title: "Nombre",
			render (val, type, doc) {
				return `${val} ${doc.apellido}`
			},
			orderable: false,
		},
		{
			data: "colonia",
			title: "Colonia",
		},
		{
			data: "telefono",
			title: "Teléfono",
			orderable: false,
		},
		{
			data: "remision",
			title: "Deuda",
			render (val, type, doc) {
				let debt = 0
				for (x of val) {
					debt += x.adeudo
				}
				return debt
			}
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-cliente-adeudo",
						color: "color-detail-icon-text"
					},
				}
			},
		},
		{
			data: "createdAt",
			title: "created",
			visible: false,
			searchable: false,
		},
		{
			data: "apellido",
			title: "apellido",
			orderable: false,
			visible: false,
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Remisiones",
			localField		: "_id",
			foreignField	: "idCliente",
			as				: "remision",
			unwind			: false,
		},
	],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[6, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})
