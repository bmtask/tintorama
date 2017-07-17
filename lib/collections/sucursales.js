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
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-sucursal",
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

TabularTables.DetalleSucursal = new Tabular.Table({
	name: "DetalleSucursal",
	collection: Meteor.users,
	columns: [
		{
			data: "profile.name",
			title: "Nombre",
		},
		{
			data: "emails[0].address",
			title: "Correo",
		},
		{
			data: "roles[0]",
			title: "Tipo de usuario",
			render (val, type, doc) {
				switch (val) {
					case "admin":
						return "Administrador"
					break;
					case "gerente":
						return "Gerente"
					break;
					case "empleado":
						return "Empleado"
					break;
				}
			},
		},
		{
			data: "bloqueado",
			title: "Bloquear",
			tmpl: Meteor.isClient && Template.tabularBlockFunction,
			tmplContext (self) {
				const data = {}
				if (!self.bloqueado) {
					data.selector = "js-bloquear-user-admin"
					data.color = "color-unblock-text"
					data.icon = "fa-unlock-alt"
				} else {
					data.selector = "js-desbloquear-user-admin"
					data.color = "color-block-text"
					data.icon = "fa-lock"
				}
				return { self, data, }
			},
			orderable: false,
			searchable: false,
		},
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularEditButtondata,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-edit-user-admin",
						color: "color-detail-icon-text"
					},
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
	extraFields: ['roles'],
	responsive: true,
	autoWidth: false,
	order: [
		[5, 'asc'],
	],
	keys: true,
})
