import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/usuariosEnLiga", {
	name: "usuariosEnLiga",
	sideNavTitle: "Usuarios",
	iconType: true,
	icon: "person",
	eventClass: "usuariosEnLiga",
	bloquearUser: blockUnblockField,
	desbloquearUser: blockUnblockField,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Usuarios En Liga",
					},
					content: {
						contentType	: "table",
						contentOptions: {
							table			: "UsuariosEnLiga",
							id				: "usuariosEnLiga",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-user-liga",
								events: [
									{
										selector	: "js-edit-user-liga",
										modal		: "js-modal-add-user-liga",
										edit		: true
									},
									{
										selector	: "js-bloquear-user-liga",
										modal		: "js-modal-bloquear-confirm",
									},
									{
										selector	: "js-desbloquear-user-liga",
										modal		: "js-modal-desbloquear-confirm",
									},
								],
							},
						},
						modalOptions: [
							{
								selector			: "js-modal-add-user-liga",
								columnType			: "single",
								titulo				: "Crear Nuevo Usuario Liga",
								editTitulo			: "Editar Usuario Liga",
								cancelarSelector	: "js-add-user-liga-cancelar",
								aceptarSelector		: "js-add-user-liga-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema				: "UserEnLiga",
									schemaUpdate		: "UserUpdate",
									id					: "userEnLigaForm",
									collection			: "Users",
									method				: "createUserEnLiga",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [],
									reset				: true,
									submitClass			: "js-nuevo-user-liga-submit",
									fields				: [
										"profile.name",
										"email",
										"password",
									],
									updateFields		: [
										"profile.name",
										"emails.0.address",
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
							},
						],
					},
				}
			}
		})
		DocHead.setTitle('DAM')
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
})
