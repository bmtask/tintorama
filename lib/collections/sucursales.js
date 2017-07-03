import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema"

Collections.Sucursales = new Mongo.Collection('Sucursales')

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormSucursal: transformHook(autoFormHook('Sucursales', 'Sucursal', 'SucursalUpdate'), 'method', function (method, doc) {
			
			return doc
		})
	})
}

Schemas.Sucursal = new SimpleSchema([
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
		direccion: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textareaProyecto",
					inputTitle: "Dirección",
					placeholder: "Ingresar Dirección",
				},
			},
		},
		telefono: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Teléfono",
					placeholder: "Ingresar Teléfono",
					inputMask: {
						mask: "(99) 9999-9999",
						isNumber: true,
					},
				},
			},
		},
		matriz: {
			type: Boolean,
			autoform: {
				label: false,
				afFieldInput: {
					type: "checkBoxProyecto",
					inputTitle: "¿Es la matriz?",
				},
			},
		},
		idMatriz: {
			type: String,
			optional: true,
			custom () {
				if (!this.field('matriz').value && !this.value) {
					return "required"
				}
			},
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Matriz de esta sucursal",
					firstOption: false,
					selector: "js-id-matriz",
					options () {
						const opts = [
								{
									label: "Seleccionar matriz",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find({ matriz: true }).forEach((val, i, collection) => {
								opts.push({
									label: val.nombre,
									value: val._id
								})
							})
						return opts
					},
				},
			},
		},
		contrasena: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Contraseña de la sucursal",
					placeholder: "Ingresar Contraseña",
				},
			},
		},
	},
])

Schemas.SucursalUpdate = new SimpleSchema([
	schemaSetup,
	__.assignIn(__.omit(Schemas.Sucursal._schema, ['matriz']), {
		idMatriz: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Matriz de esta sucursal",
					firstOption: false,
					selector: "js-id-matriz",
					options () {
						const opts = [
								{
									label: "Seleccionar matriz",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find({ matriz: true }).forEach((val, i, collection) => {
								opts.push({
									label: val.nombre,
									value: val._id
								})
							})
						return opts
					},
				},
			},
		},
	})
])

TabularTables.Sucursales = new Tabular.Table({
	name		: "Sucursales",
	collection	: Collections.Sucursales,
	responsive	: true,
	autoWidth	: false,
	path		: {
		name: "detalleSucursal",
		vars: [
			{ id: "_id" },
		],
	},
	columns		: [
		{
			data: "nombre",
			title: "Nombre",
		},
		{
			data: "telefono",
			title: "Teléfono",
			orderable: false,
		},
		{
			data: "direccion",
			title: "Dirección",
			orderable: false,
			searchable: false,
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
						selector: "js-edit-sucursal color-detail-icon-text",
						icon: "border_color",
					}
				}
			},
			orderable: false,
			searchable: false,
		},
		{
			data: "createdAt",
			title: "created",
			visible: false,
			searchable: false,
		},
	],
	extraFields	: [],
	joins		: [],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[4, 'asc'],
	],
})
