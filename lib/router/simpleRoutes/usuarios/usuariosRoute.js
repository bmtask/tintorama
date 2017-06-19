import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/usuarios", {
	name: "usuarios",
    sideNavTitle: "Usuarios",
    iconType: true,
    icon: "person",
    eventClass: "usuarios",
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
						title		: "Usuarios Admin",
					},
					content: {
                        contentType		: "table",
                        contentOptions	: {
                            table			: "UsuariosAdmin",
                            id				: "usuariosAdmin",
                            selector		: {
								roles: {
									$in: ['admin']
								}
							},
                            tabularOptions	: {
                                addBtn: "js-tabular-add-user",
                                events: [
                                    {
                                        selector	: "js-edit-user-admin",
                                        modal		: "js-modal-add-user-admin",
										edit		: true
                                    },
									{
										selector	: "js-bloquear-user-admin",
										modal		: "js-modal-bloquear-confirm",
									},
									{
										selector	: "js-desbloquear-user-admin",
										modal		: "js-modal-desbloquear-confirm",
									},
                                ],
                            },
                        },
                        modalOptions	: [
							{
								selector			: "js-modal-add-user-admin",
								columnType			: "single",
								titulo				: "Crear Nuevo Usuario",
								editTitulo			: "Editar Usuario",
								cancelarSelector	: "js-add-user-admin-cancelar",
								aceptarSelector		: "js-add-user-admin-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema				: "User",
									schemaUpdate		: "UserUpdate",
									id					: "userAdminForm",
									collection			: "Users",
									method				: "createUserAdmin",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [
										"services",
										"roles",
										"bloqueado",
										"identificador",
									],
									reset				: true,
									submitClass			: "js-nuevo-user-admin-submit",
									fields				: [
										"profile.name",
										"email",
										"password",
									],
									updateFields		: [
										"profile.name",
										"emails.0.address",
									]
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
				},
			},
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
})
