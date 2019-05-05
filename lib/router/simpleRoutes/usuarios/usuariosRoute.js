import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/usuarios", {
	name: "usuarios",
	sideNavTitle: "Usuarios",
	iconType: true,
	icon: "supervisor_account",
	eventClass: "usuarios",
	bloquearUser: blockUnblockField,
	desbloquearUser: blockUnblockField,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	usedUserName: function (e, instance) {
		e.preventDefault()
		console.log('message')
	},
	testAdrian: function () {
		const parent = findOwnContext(document.querySelector('.simple-list-container'))
		parent.miVariable = new ReactiveVar()
		parent.miVariable.set("hello_world")
		console.log(parent.miVariable.get());
	},
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					keyTable: true,
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Usuarios",
					},
					content: {
						contentType		: "table",
						contentOptions	: {
							table			: "UsuariosAdmin",
							id				: "usuariosAdmin",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-user",
								events: [
									{
										selector	: "js-edit-user-admin",
										modal		: "js-modal-add-user-admin",
										edit		: true,
									},
									{
										selector	: "js-bloquear-user-admin",
										modal		: "js-modal-bloquear-confirm",
									},
									{
										selector	: "js-desbloquear-user-admin",
										modal		: "js-modal-desbloquear-confirm",
									},
									{
										selector	: "autoform-js-add-user-admin-aceptar",
										name 		: "usedUserName",
									},
								],
								keyTable: "events[0]",
							},
						},
						subscribes			: [
							// {
							// 	name		: "subSucursales",
							// 	collection	: "Sucursales",
							// 	query		: {},
							// 	projection	: {},
							// },
							// {
							// 	name		: "users",
							// 	collection	: "users",
							// 	query		: {},
							// 	projection	: {},
							// },
						],
						modalOptions	: [
							{
								selector			: "js-modal-add-user-admin",
								columnType			: "double",
								titulo				: "Crear Nuevo Usuario",
								editTitulo			: "Editar Usuario",
								cancelarSelector	: "js-add-user-admin-cancelar",
								aceptarSelector		: "js-add-user-admin-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema				: "User",
									schemaUpdate		: "UserUpdate",
									id					: "newUserForm",
									collection			: "users",
									method				: "createNewUserAdrian",
									methodUpdate		: "autoFormUpdateAdrian",
									omitFields			: "",
									omitFieldsUpdate	: [
										"services",
										"bloqueado",
										"identificador",
									],
									reset				: true,
									focus				: true,
									submitClass			: "js-nuevo-user-admin-submit",
									fields				: [
										"profile.name",
										"profile.apellido",
										"username",
										"setRole",
										"password",
										"idSucursal",
										"idSucursal2"
									],
									updateFields		: [
										"profile.name",
										"profile.apellido",
										"username",
										"roles",
										"password",
										"idSucursal",
										"idSucursal2"
									],
								},
							},
							{
								selector			: "js-modal-bloquear-confirm",
								columnType			: "single",
								titulo				: "Bloquear Usuario",
								textContent			: [
									"Estas a punto de bloquear un usuario.",
									"¿Estás seguro?",
								],
								cancelarSelector	: "js-modal-bloquear-cancelar",
								aceptarSelector		: "js-modal-bloquear-aceptar",
								aceptarEvent		: "bloquearUser",
								openOptions			: "",
								closeOptions		: "",
								keyTable			: true,
							},
							{
								selector			: "js-modal-desbloquear-confirm",
								columnType			: "single",
								titulo				: "Desbloquear Usuario",
								textContent			: [
									"Estas a punto de desbloquear un usuario.",
									"¿Estás seguro?",
								],
								cancelarSelector	: "js-modal-desbloquear-cancelar",
								aceptarSelector		: "js-modal-desbloquear-aceptar",
								aceptarEvent		: "desbloquearUser",
								openOptions			: "",
								closeOptions		: "",
								keyTable			: true,
							},
						],
					},
				},
			},
		})
		DocHead.setTitle('Tintorama')
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
})
