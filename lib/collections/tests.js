import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook } from "./schema"

Collections.Tests = new Mongo.Collection('Tests')
Collections.Options = new Mongo.Collection('Options')

Schemas.nuevoTest = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				},
			},
		},
		jugadores: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Jugadores",
					firstOption: false,
					options: [
						{
							label: "Seleccionar jugadores",
							value: "",
							disabled: true,
						},
						{
							label: "10",
							value: 10,
						},
						{
							label: "12",
							value: 12,
						},
					],
				},
			},
		},
	},
])

Schemas.nuevoTestImagen = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				},
			},
		},
		jugadores: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Jugadores",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Seleccionar Opción",
									value: "",
									disabled: true
								},
							],
							vals = Collections.Options.find().fetch()
						vals.map(i => {
							opts.push({ value: i.value, label: i.label })
						})
						return opts
					},
					// options: [
					// 	{
					// 		label: "Seleccionar jugadores",
					// 		value: "",
					// 		disabled: true,
					// 	},
					// 	{
					// 		label: "10",
					// 		value: 10,
					// 	},
					// 	{
					// 		label: "12",
					// 		value: 12,
					// 	},
					// ],
				},
			},
		},
		imagen: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "imageProyecto",
					btnTitle: "Adjuntar Imagen",
					border: true,
				},
			},
		},
		// fechaInicio: {
		// 	type: Date,
		// 	autoform: {
		// 		label: false,
		// 		afFieldInput: {
		// 			type: "dateProyecto",
		// 			inputTitle: "Fecha de Inicio",
		// 			placeholder: "Fecha de Inicio",
		// 			picker: {},
		// 		},
		// 	},
		// },
		// jornadas: {
		// 	type: Number,
		// 	max: 10,
		// 	min: 1,
		// 	autoform: {
		// 		label: false,
		// 		afFieldInput: {
		// 			type: "increaseDecreaseProyecto",
		// 			inputTitle: "Jornadas",
		// 			aN: {
		// 				minimumValue: "0",
		// 				maximumValue: "10",
		// 			},
		// 		},
		// 	},
		// },
	},
])

Schemas.nuevoTestRamon = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				},
			},
		},
		jugadores: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Jugadores",
					firstOption: false,
					options: [
						{
							label: "Seleccionar jugadores",
							value: "",
							disabled: true,
						},
						{
							label: "10",
							value: 10,
						},
						{
							label: "12",
							value: 12,
						},
					],
				},
			},
		},
		isEnabled: {
			type: Boolean,
			autoform: {
				label: false,
				afFieldInput: {
					type: "checkBoxProyecto",
					btnTitle: "Habilitar",
					border: true,
				}
			},
		},
		isEnabled2: {
			type: Boolean,
			autoform: {
				label: false,
				afFieldInput: {
					type: "switchProyecto",
					btnTitle: "Habilitar",
					border: true,
				}
			},
		},
		color: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "colorProyecto",
					btnTitle: "Habilitar",
					border: true,
				}
			},
		},
	},
])

Schemas.testPass = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				},
			},
		},
		jugadores: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Jugadores",
					firstOption: false,
					options: [
						{
							label: "Seleccionar jugadores",
							value: "",
							disabled: true,
						},
						{
							label: "10",
							value: 10,
						},
						{
							label: "12",
							value: 12,
						},
					],
				},
			},
		},
		password: {
			type: String,
			min: 8,
			max: 16,
			autoform: {
				label: false,
				afFieldInput: {
					type: "passwordProyecto",
					inputTitle: "Contraseña",
					placeholder: "Contraseña",
					confirmTitle: "Confirmar Contraseña",
					confirmPlaceholder: "Confirmar Contraseña",
				},
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormNuevoTest			: autoFormHook('Tests', 'nuevoTest'),
		autoFormNuevoTestPass		: autoFormHook('Tests', 'nuevoTest'),
		autoFormNuevoTestTabular	: autoFormHook('Tests', 'nuevoTest'),
		autoFormNuevoTestMulti		: autoFormHook('Tests', 'nuevoTest'),
		autoFormTestImagen			: autoFormImageHook('Tests', 'nuevoTestImagen'),
		autoFormTestRamon			: autoFormHook('Tests', 'nuevoTestRamon'),
	})
}

TabularTables.Tests = new Tabular.Table({
	name: "Tests",
	collection: Collections["Tests"],
	columns: [
		{
			data: "nombre",
			title: "Nombre",
		},
		{
			data: "jugadores",
			title: "Jugadores",
		},
		{
			data: "createdAt",
			title: "Fecha",
			render (val, type, doc) {
				return moment(val).format('DD/MM/YYYY')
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
						selector: "js-view-detalle",
						color: "proyecto-purple-text"
					},
				}
			},
		},
		{
			data: "_id",
			title: "Modal Test",
			tmpl: Meteor.isClient && Template.tabularEditButtondata,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-view-modal-test",
						color: "color-highlight"
					},
				}
			},
		},
	],
	extraFields: [
		"imagen",
	],
	responsive: true,
	autoWidth: false,
})
