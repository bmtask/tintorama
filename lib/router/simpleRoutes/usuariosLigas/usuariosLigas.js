import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/usuariosLigas", {
	name: "usuariosLigas",
	sideNavTitle: "Usuarios Ligas",
	iconType: true,
	icon: "supervisor_account",
	eventClass: "usuariosLigas",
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
						title		: "Usuarios Ligas",
					},
					content: {
						contentType	: "table",
						contentOptions: {
							table			: "UsuariosLigas",
							id				: "usuariosLigas",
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
						subscribes: [
							{
								name		: "subLigas",
								collection	: "Ligas",
								query		: {},
								projection	: {},
							},
						],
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
									schema				: "UserLiga",
									schemaUpdate		: "UserLigaUpdate",
									id					: "userLigaForm",
									collection			: "Users",
									method				: "createUserLiga",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [],
									reset				: true,
									submitClass			: "js-nuevo-user-liga-submit",
									fields				: [
										"idLiga",
										"profile.name",
										"email",
										"password",
									],
									updateFields		: [
										"idLiga",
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
