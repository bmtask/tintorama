import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema"

Collections.Users = Meteor.users

Schemas.User = new SimpleSchema([
	schemaSetup,
	{
		email: {
			type: String,
			regEx: SimpleSchema.RegEx.Email,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Correo",
					placeholder: "Correo",
				}
			}
		},
		profile: {
			type: Object,
		},
		"profile.name": {
			type: String,
			optional: false,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				}
			}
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
					placeholder: "8 a 16 caracteres",
					confirmTitle: "Confirmar Contraseña",
					confirmPlaceholder: "8 a 16 caracteres",
				}
			}
		},
		confirmPassword:{
			type:String,
			optional:true
		}
	},
])
 
Schemas.UserUpdate = new SimpleSchema([
	schemaSetup,
	{
		emails: {
			type: [Object],
			optional: false,
		},
		"emails.$.address": {
			type: String,
			regEx: SimpleSchema.RegEx.Email,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Correo",
					placeholder: "Correo",
				}
			}
		},
		profile: {
			type: Object,
		},
		"profile.name": {
			type: String,
			optional: false,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				}
			}
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		userLigaForm	: autoFormHook('Users', 'UserLiga', 'UserLigaUpdate'),
		userAdminForm	: autoFormHook('Users', 'User', 'UserUpdate'),
		userEnLigaForm	: transformHook(autoFormHook('Users', 'UserEnLiga', 'UserUpdate'), 'method', function (method, doc) {
			doc.idLiga = Meteor.user().idLiga
			return doc
		}),
		autoFormInsertEquipo: transformHook(autoFormImageHook('Users', 'UserEquipo', 'UserEquipoUpdate'), 'method', function (method, doc) {
			doc.idDivision = FlowRouter.getParam('dId')
			return doc
		}),
		visorForm		: transformHook(autoFormHook('Users', 'Visor', 'UserLigaUpdate'), 'method', function (method, doc) {
			if (isRole('liga')) {
				doc.idLiga = Meteor.user().idLiga
			}
			doc.setRole = ['visor']
			doc.other = { idLiga: doc.idLiga }
			return doc
		}),
		autoFormInsertVisor: autoFormHook('Users', 'UserUpdate', 'UserUpdate'),
	})
}

TabularTables.UsuariosAdmin = new Tabular.Table({
	name: "UsuariosAdmin",
	collection: Collections.Users,
	columns: [
		{
			data: "_id",
			title: "ID",
		},
		{
			data: "profile.name",
			title: "Nombre",
		},
		{
			data: "emails",
			title: "Correo",
			render (val, type, doc) {
				return val[0].address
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
		},
	],
	responsive: true,
	autoWidth: false,
    selector (uId) {
        return {
			roles: {
				$in: ['admin']
			}
		}
    }
})

Schemas.UserLiga = new SimpleSchema([
	Schemas.User,
	{
		idLiga: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Liga",
					firstOption: false,
					options () {
						let opts = [
							{
								label: "Seleccionar Opción",
								value: "",
								disabled: true
							},
						],
						vals = Collections.Ligas.find().fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
	},
])

Schemas.UserLigaUpdate = new SimpleSchema([
	Schemas.UserUpdate,
	{
		idLiga: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Liga",
					firstOption: false,
					options () {
						let opts = [
							{
								label: "Seleccionar Opción",
								value: "",
								disabled: true
							},
						],
						vals = Collections.Ligas.find().fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
	},
])

TabularTables.UsuariosLigas = new Tabular.Table({
	name: "UsuariosLigas",
	collection: Collections["Users"],
	columns: [
		{
			data: "_id",
			title: "ID",
		},
		{
			data: "profile.name",
			title: "Nombre",
		},
		{
			data: "liga.nombre",
			title: "Liga",
		},
		{
			data: "deporte.nombre",
			title: "Deporte",
		},
		{
			data: "emails",
			title: "Correo",
			render (val, type, doc) {
				return val[0].address
			},
		},
		{
			data: "bloqueado",
			title: "Bloquear",
			tmpl: Meteor.isClient && Template.tabularBlockFunction,
			tmplContext (self) {
				const data = {}
				if (!self.bloqueado) {
					data.selector = "js-bloquear-user-liga"
					data.color = "color-unblock-text"
					data.icon = "fa-unlock-alt"
				} else {
					data.selector = "js-desbloquear-user-liga"
					data.color = "color-block-text"
					data.icon = "fa-lock"
				}
				return { self, data, }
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
						selector: "js-edit-user-liga",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	extraFields: [
		"idLiga",
	],
	responsive: true,
	autoWidth: false,
    selector (uId) {
        return {
			roles: {
				$in: ['liga']
			}
		}
    },
	joins: [
		{
			from			: "Ligas",
			localField		: "idLiga",
			foreignField	: "_id",
			as				: "liga",
			unwind			: true,
		},
		{
			from			: "Deportes",
			localField		: "liga.idDeporte",
			foreignField	: "_id",
			as				: "deporte",
			unwind			: true,
		},
	],
})

Schemas.UserEnLiga = new SimpleSchema([
	Schemas.User,
	{
		idLiga: {
			type: String,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			}
		},
	},
])

TabularTables.UsuariosEnLiga = new Tabular.Table({
	name: "UsuariosEnLiga",
	collection: Collections["Users"],
	columns: [
		{
			data: "_id",
			title: "ID",
		},
		{
			data: "profile.name",
			title: "Nombre",
		},
		{
			data: "emails",
			title: "Correo",
			render (val, type, doc) {
				return val[0].address
			},
		},
		{
			data: "bloqueado",
			title: "Bloquear",
			tmpl: Meteor.isClient && Template.tabularBlockFunction,
			tmplContext (self) {
				const data = {}
				if (!self.bloqueado) {
					data.selector = "js-bloquear-user-liga"
					data.color = "color-unblock-text"
					data.icon = "fa-unlock-alt"
				} else {
					data.selector = "js-desbloquear-user-liga"
					data.color = "color-block-text"
					data.icon = "fa-lock"
				}
				return { self, data, }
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
						selector: "js-edit-user-liga",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	responsive: true,
	autoWidth: false,
    selector (uId) {
        return {
			idLiga: Meteor.users.findOne({ _id: uId }).idLiga
		}
    }
})

Schemas.UserEquipo = new SimpleSchema([
	Schemas.User,
	{
		idDivision: {
			type: String,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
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

Schemas.UserEquipoUpdate = new SimpleSchema([
	Schemas.UserUpdate,
	{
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

Schemas.Visor = new SimpleSchema([
	Schemas.User,
	{
		idLiga: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Liga",
					firstOption: false,
					options () {
						let opts = [
							{
								label: "Seleccionar Opción",
								value: "",
								disabled: true
							},
						],
						vals = Collections.Ligas.find().fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
	},
])

Schemas.VisorEnLiga = new SimpleSchema([
	Schemas.Visor.pick(['schema', 'collection', 'setRole', 'setRole.$', 'other', 'email', 'profile', 'profile.name', 'password']),
	{
		idLiga: {
			type: String,
			optional: true,
		},
	}
])

TabularTables.Visores = new Tabular.Table({
	name		: "Visores",
	collection	: Collections.Users,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "_id",
			title: "ID",
		},
		{
			data: "profile.name",
			title: "Nombre",
		},
		{
			data: "emails",
			title: "Correo",
			render (val, type, doc) {
				return val[0].address
			},
		},
		{
			data: "bloqueado",
			title: "Bloquear",
			tmpl: Meteor.isClient && Template.tabularBlockFunction,
			tmplContext (self) {
				const data = {}
				if (!self.bloqueado) {
					data.selector = "js-bloquear-visor"
					data.color = "color-unblock-text"
					data.icon = "fa-unlock-alt"
				} else {
					data.selector = "js-desbloquear-visor"
					data.color = "color-block-text"
					data.icon = "fa-lock"
				}
				return { self, data, }
			},
		},
        {
			data: "_id",
			title: "Ver Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-visor",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	selector (uId) {
		const user = Meteor.users.findOne(uId),
			idLiga = (user && user.idLiga) ? { idLiga: user.idLiga } : {}
		return __.assignIn(
			{
				roles: {
					$in: ['visor'],
				},
			},
			idLiga
		)
	},
})
