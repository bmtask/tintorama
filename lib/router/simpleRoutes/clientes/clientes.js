import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/clientes", {
	name: "clientes",
	sideNavTitle: "Clientes",
	iconType: true,
	icon: "person",
	eventClass: "clientes",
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
						title		: "Clientes",
					},
					content: {
						contentType		: "table",
						contentOptions	: {
							table			: "Clientes",
							id				: "tabularClientes",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-cliente",
								// events: [
								// 	{
								// 		selector	: "js-edit-user-admin",
								// 		modal		: "js-modal-add-user-admin",
								// 		edit		: true
								// 	},
								// 	{
								// 		selector	: "js-bloquear-user-admin",
								// 		modal		: "js-modal-bloquear-confirm",
								// 	},
								// 	{
								// 		selector	: "js-desbloquear-user-admin",
								// 		modal		: "js-modal-desbloquear-confirm",
								// 	},
								// ],
							},
						},
						modalOptions	: [
							{
								selector			: "js-modal-add-cliente",
								columnType			: "single",
								titulo				: "Agregar Nuevo Cliente",
								editTitulo			: "Editar Cliente",
								cancelarSelector	: "js-add-cliente-cancelar",
								aceptarSelector		: "js-add-cliente-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema				: "Cliente",
									schemaUpdate		: "Cliente",
									id					: "autoFormCliente",
									collection			: "Clientes",
									method				: "autoFromInsert",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [],
									reset				: true,
									submitClass			: "js-nuevo-cliente-submit",
									fields				: [
										"nombre",
									],
									updateFields		: [],
								},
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
