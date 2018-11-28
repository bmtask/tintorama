import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook, transformHookNew } from "./schema"

Collections.users = Meteor.users

Schemas.User = new SimpleSchema([
	schemaSetup,
	{
		username: {
			type: String,
			min: 4,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Usuario",
					placeholder: "Usuario (4 a 10 caracteres)",
				}
			}
		},
		// email: {
		// 	type: String,
		// 	regEx: SimpleSchema.RegEx.Email,
		// 	autoform:{
		// 		label: false,
		// 		afFieldInput: {
		// 			type: "textProyecto",
		// 			inputTitle: "Correo",
		// 			placeholder: "Correo",
		// 		}
		// 	}
		// },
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
		"profile.apellido": {
			type: String,
			optional: false,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Apellido",
					placeholder: "Apellido",
				}
			}
		},
		setRole: {
			type: String,
			optional: false,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Tipo de usuario",
					firstOption: false,
					options () {
						return [
							{
								label: "Seleccionar tipo de usuario",
								value: "",
								disabled: true,
							},
							{
								label: "Administrador",
								value: "admin",
							},
							{
								label: "Gerente General",
								value: "gerenteGeneral",
							},
							{
								label: "Gerente",
								value: "gerente",
							},
							{
								label: "Empleado",
								value: "empleado",
							},
						]
					},
				},
			},
		},
		idSucursal: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Sucursal",
					firstOption: false,
					selector: "js-id-sucursal",
					options () {
						const opts = [
								{
									label: "Seleccionar sucursal",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find().forEach((val, i, collection) => {
								opts.push({
									value: val._id,
									label: val.nombre
								})
							})
						return opts
					},
				},
			},
		},
		idSucursal2: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Sucursal Secundaria",
					firstOption: false,
					selector: "js-id-sucursal",
					options () {
						const opts = [
								{
									label: "Seleccionar sucursal",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find().fetch()
							vals.map(i => {
								opts.push({ value: i._id, label: i.nombre })
							})
							return opts
					},
				},
			},
		},
		password: {
			type: String,
			min: 4,
			max: 10,
			autoform: {
				label: false,
				afFieldInput: {
					type: "passwordProyecto",
					inputTitle: "Contraseña",
					placeholder: "4 a 10 caracteres",
					confirmTitle: "Confirmar Contraseña",
					confirmPlaceholder: "4 a 10 caracteres",
				}
			}
		},
		confirmPassword:{
			type: String,
			optional:true
		},
	},
])

Schemas.UserUpdate = new SimpleSchema([
	schemaSetup,
	{
		username: {
			type: String,
			min: 4,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Usuario",
					placeholder: "Usuario",
				}
			}
		},
		profile: {
			type: Object,
			optional: false,
		},
		"profile.name": {
			type: String,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				}
			}
		},
		"profile.apellido": {
			type: String,
			optional: false,
			autoform:{
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Apellido",
					placeholder: "Apellido",
				}
			}
		},
		roles: {
			type: String,
			optional: false,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Tipo de usuario",
					firstOption: false,
					options () {
						return [
							{
								label: "Seleccionar tipo de usuario",
								value: "",
								disabled: true,
							},
							{
								label: "Administrador",
								value: "admin",
							},
							{
								label: "Gerente General",
								value: "gerenteGeneral",
							},
							{
								label: "Gerente",
								value: "gerente",
							},
							{
								label: "Empleado",
								value: "empleado",
							},
						]
					},
				},
			},
		},
		idSucursal: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Sucursal",
					firstOption: false,
					selector: "js-id-sucursal",
					options () {
						const opts = [
								{
									label: "Seleccionar sucursal",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find().fetch()
							vals.map(i => {
														opts.push({ value: i._id, label: i.nombre })
													})
													return opts
					},
				},
			},
		},
		idSucursal2: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Sucursal Secundaria",
					firstOption: false,
					selector: "js-id-sucursal",
					options () {
						const opts = [
								{
									label: "Seleccionar sucursal",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find().fetch()
							vals.map(i => {
								opts.push({ value: i._id, label: i.nombre })
							})
							return opts
					},
				},
			},
		},
		password: {
			type: String,
			min: 4,
			max: 10,
			autoform: {
				label: false,
				afFieldInput: {
					type: "passwordProyecto",
					inputTitle: "Contraseña",
					placeholder: "4 a 10 caracteres",
					confirmTitle: "Confirmar Contraseña",
					confirmPlaceholder: "4 a 10 caracteres",
				}
			}
		},
		confirmPassword:{
			type:String,
			max: 10,
			optional:true
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		// newUserForm		: transformHook(afHook('users', 'User', 'UserUpdate'), 'method-update', function (method, doc) {
		// const role = doc.$set.roles
		// doc.$set.other = { roles: [role] }
		// return doc
		// }),
		newUserForm		: transformHookNew(afHook('users', 'User', 'UserUpdate'),[{type:'before', method:'method-update'},{type:'onError'}], function (hook, doc, error, result) {
			switch(hook.type){
				case 'before':
					switch(hook.method){
						case 'method-update':
							const role = doc.$set.roles
							doc.$set.other = { roles: [role] }
							return doc
						break;
					}
				break;
				case 'onError':
					if (result.error == "usuario-en-uso") {
						Materialize.toast('El nombre de usuario ya esta en uso', 2000, 'red')
					}
				break;
			}
		}),
	})
}

TabularTables.UsuariosAdmin = new Tabular.Table({
	name: "UsuariosAdmin",
	collection: Collections.users,
	columns: [
		{
			data: "profile.name",
			title: "Nombre",
			render (val, type, doc) {
				return `${val} ${doc.profile.apellido}`
			},
			orderable: false,
		},
		{
			data: "username",
			title: "Usuario",
		},
		{
			data: "roles[0]",
			title: "Tipo de usuario",
			render (val, type, doc) {
				switch (val) {
					case "admin":
						return "Administrador"
					break;
					case "gerenteGeneral":
						return "Gerente General"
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
						color: "color-edit-icon-text"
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
		{
			data: "profile.apellido",
			title: "apellido",
			orderable: false,
			visible: false,
		},
	],
	extraFields: ['roles', 'idSucursal', '_id'],
	responsive: true,
	autoWidth: false,
	order: [
		[5, 'asc'],
	],
	keys: true,
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

// Schemas.UserLiga = new SimpleSchema([
// 	Schemas.User,
// 	{
// 		idLiga: {
// 			type: String,
// 			autoform: {
// 				label: false,
// 				afFieldInput: {
// 					type: "selectProyecto",
// 					inputTitle: "Liga",
// 					firstOption: false,
// 					options () {
// 						let opts = [
// 							{
// 								label: "Seleccionar OpciÃ³n",
// 								value: "",
// 								disabled: true
// 							},
// 						],
// 						vals = Collections.Ligas.find().fetch()
// 						vals.map(i => {
// 							opts.push({ value: i._id, label: i.nombre })
// 						})
// 						return opts
// 					},
// 				},
// 			},
// 		},
// 	},
// ])
//
// Schemas.UserLigaUpdate = new SimpleSchema([
// 	Schemas.UserUpdate,
// 	{
// 		idLiga: {
// 			type: String,
// 			autoform: {
// 				label: false,
// 				afFieldInput: {
// 					type: "selectProyecto",
// 					inputTitle: "Liga",
// 					firstOption: false,
// 					options () {
// 						let opts = [
// 							{
// 								label: "Seleccionar OpciÃ³n",
// 								value: "",
// 								disabled: true
// 							},
// 						],
// 						vals = Collections.Ligas.find().fetch()
// 						vals.map(i => {
// 							opts.push({ value: i._id, label: i.nombre })
// 						})
// 						return opts
// 					},
// 				},
// 			},
// 		},
// 	},
// ])
//
// TabularTables.UsuariosLigas = new Tabular.Table({
// 	name: "UsuariosLigas",
// 	collection: Collections["users"],
// 	columns: [
// 		{
// 			data: "_id",
// 			title: "ID",
// 		},
// 		{
// 			data: "profile.name",
// 			title: "Nombre",
// 		},
// 		{
// 			data: "liga.nombre",
// 			title: "Liga",
// 		},
// 		{
// 			data: "deporte.nombre",
// 			title: "Deporte",
// 		},
// 		{
// 			data: "emails",
// 			title: "Correo",
// 			render (val, type, doc) {
// 				return val[0].address
// 			},
// 		},
// 		{
// 			data: "bloqueado",
// 			title: "Bloquear",
// 			tmpl: Meteor.isClient && Template.tabularBlockFunction,
// 			tmplContext (self) {
// 				const data = {}
// 				if (!self.bloqueado) {
// 					data.selector = "js-bloquear-user-liga"
// 					data.color = "color-unblock-text"
// 					data.icon = "fa-unlock-alt"
// 				} else {
// 					data.selector = "js-desbloquear-user-liga"
// 					data.color = "color-block-text"
// 					data.icon = "fa-lock"
// 				}
// 				return { self, data, }
// 			},
// 		},
// 		{
// 			data: "_id",
// 			title: "Editar",
// 			tmpl: Meteor.isClient && Template.tabularEditButtondata,
// 			tmplContext (self) {
// 				return {
// 					self,
// 					data: {
// 						selector: "js-edit-user-liga",
// 						color: "color-detail-icon-text"
// 					},
// 				}
// 			},
// 		},
// 	],
// 	extraFields: [
// 		"idLiga",
// 	],
// 	responsive: true,
// 	autoWidth: false,
// 	selector (uId) {
// 		return {
// 			roles: {
// 				$in: ['liga']
// 			}
// 		}
// 	},
// 	joins: [
// 		{
// 			from			: "Ligas",
// 			localField		: "idLiga",
// 			foreignField	: "_id",
// 			as				: "liga",
// 			unwind			: true,
// 		},
// 		{
// 			from			: "Deportes",
// 			localField		: "liga.idDeporte",
// 			foreignField	: "_id",
// 			as				: "deporte",
// 			unwind			: true,
// 		},
// 	],
// })
//
// Schemas.UserEnLiga = new SimpleSchema([
// 	Schemas.User,
// 	{
// 		idLiga: {
// 			type: String,
// 			optional: true,
// 			autoform: {
// 				hidden: true,
// 				label: false,
// 			}
// 		},
// 	},
// ])
//
// TabularTables.UsuariosEnLiga = new Tabular.Table({
// 	name: "UsuariosEnLiga",
// 	collection: Collections["users"],
// 	columns: [
// 		{
// 			data: "_id",
// 			title: "ID",
// 		},
// 		{
// 			data: "profile.name",
// 			title: "Nombre",
// 		},
// 		{
// 			data: "emails",
// 			title: "Correo",
// 			render (val, type, doc) {
// 				return val[0].address
// 			},
// 		},
// 		{
// 			data: "bloqueado",
// 			title: "Bloquear",
// 			tmpl: Meteor.isClient && Template.tabularBlockFunction,
// 			tmplContext (self) {
// 				const data = {}
// 				if (!self.bloqueado) {
// 					data.selector = "js-bloquear-user-liga"
// 					data.color = "color-unblock-text"
// 					data.icon = "fa-unlock-alt"
// 				} else {
// 					data.selector = "js-desbloquear-user-liga"
// 					data.color = "color-block-text"
// 					data.icon = "fa-lock"
// 				}
// 				return { self, data, }
// 			},
// 		},
// 		{
// 			data: "_id",
// 			title: "Editar",
// 			tmpl: Meteor.isClient && Template.tabularEditButtondata,
// 			tmplContext (self) {
// 				return {
// 					self,
// 					data: {
// 						selector: "js-edit-user-liga",
// 						color: "color-detail-icon-text"
// 					},
// 				}
// 			},
// 		},
// 	],
// 	responsive: true,
// 	autoWidth: false,
// 	selector (uId) {
// 		return {
// 			idLiga: Meteor.users.findOne({ _id: uId }).idLiga
// 		}
// 	}
// })
//
// Schemas.UserEquipo = new SimpleSchema([
// 	Schemas.User,
// 	{
// 		idDivision: {
// 			type: String,
// 			optional: true,
// 			autoform: {
// 				hidden: true,
// 				label: false,
// 			}
// 		},
// 		imagen: {
// 			type: String,
// 			autoform: {
// 				label: false,
// 				afFieldInput: {
// 					type: "imageProyecto",
// 					btnTitle: "Adjuntar Imagen",
// 					border: true,
// 				}
// 			},
// 		},
// 	},
// ])
//
// Schemas.UserEquipoUpdate = new SimpleSchema([
// 	Schemas.UserUpdate,
// 	{
// 		imagen: {
// 			type: String,
// 			autoform: {
// 				label: false,
// 				afFieldInput: {
// 					type: "imageProyecto",
// 					btnTitle: "Adjuntar Imagen",
// 					border: true,
// 				}
// 			},
// 		},
// 	},
// ])
//
// Schemas.Visor = new SimpleSchema([
// 	Schemas.User,
// 	{
// 		idLiga: {
// 			type: String,
// 			autoform: {
// 				label: false,
// 				afFieldInput: {
// 					type: "selectProyecto",
// 					inputTitle: "Liga",
// 					firstOption: false,
// 					options () {
// 						let opts = [
// 							{
// 								label: "Seleccionar OpciÃ³n",
// 								value: "",
// 								disabled: true
// 							},
// 						],
// 						vals = Collections.Ligas.find().fetch()
// 						vals.map(i => {
// 							opts.push({ value: i._id, label: i.nombre })
// 						})
// 						return opts
// 					},
// 				},
// 			},
// 		},
// 	},
// ])
//
// Schemas.VisorEnLiga = new SimpleSchema([
// 	Schemas.Visor.pick(['schema', 'collection', 'setRole', 'setRole.$', 'other', 'email', 'profile', 'profile.name', 'password']),
// 	{
// 		idLiga: {
// 			type: String,
// 			optional: true,
// 		},
// 	}
// ])
//
// TabularTables.Visores = new Tabular.Table({
// 	name		: "Visores",
// 	collection	: Collections.users,
// 	responsive	: true,
// 	autoWidth	: false,
// 	columns		: [
// 		{
// 			data: "_id",
// 			title: "ID",
// 		},
// 		{
// 			data: "profile.name",
// 			title: "Nombre",
// 		},
// 		{
// 			data: "emails",
// 			title: "Correo",
// 			render (val, type, doc) {
// 				return val[0].address
// 			},
// 		},
// 		{
// 			data: "bloqueado",
// 			title: "Bloquear",
// 			tmpl: Meteor.isClient && Template.tabularBlockFunction,
// 			tmplContext (self) {
// 				const data = {}
// 				if (!self.bloqueado) {
// 					data.selector = "js-bloquear-visor"
// 					data.color = "color-unblock-text"
// 					data.icon = "fa-unlock-alt"
// 				} else {
// 					data.selector = "js-desbloquear-visor"
// 					data.color = "color-block-text"
// 					data.icon = "fa-lock"
// 				}
// 				return { self, data, }
// 			},
// 		},
// 		{
// 			data: "_id",
// 			title: "Ver Detalle",
// 			tmpl: Meteor.isClient && Template.tabularDetailButton,
// 			tmplContext (self) {
// 				return {
// 					self,
// 					data: {
// 						selector: "js-detalle-visor",
// 						color: "color-detail-icon-text"
// 					},
// 				}
// 			},
// 		},
// 	],
// 	selector (uId) {
// 		const user = Meteor.users.findOne(uId),
// 			idLiga = (user && user.idLiga) ? { idLiga: user.idLiga } : {}
// 		return __.assignIn(
// 			{
// 				roles: {
// 					$in: ['visor'],
// 				},
// 			},
// 			idLiga
// 		)
// 	},
// })