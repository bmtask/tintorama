import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/visores", {
	name: "visores",
	sideNavTitle: "Visores",
	iconType: true,
	icon: "remove_red_eye",
	eventClass: "visores",
	bloquearUser: blockUnblockField,
	desbloquearUser: blockUnblockField,
	detalleVisor (e, instance) {
		e.preventDefault()
		FlowRouter.go('detalleVisor', { id: this.self._id })
	},
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		let fields = [
				"idLiga",
				"profile.name",
				"email",
				"password",
			],
			schema = "Visor",
			subscribes = [
				{
					name		: "subLigas",
					collection	: "Ligas",
					query		: {},
					projection	: {},
				},
			]
		if (isRole('liga')) {
			fields.splice(0, 1)
			schema = "VisorEnLiga"
			subscribes.splice(0)
		}
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Visores",
					},
					content: {
						contentType	: "table",
						contentOptions: {
							table			: "Visores",
							id				: "visoresTable",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-visor",
								events: [
									{
										selector	: "js-bloquear-visor",
										modal		: "js-modal-bloquear-confirm",
									},
									{
										selector	: "js-desbloquear-visor",
										modal		: "js-modal-desbloquear-confirm",
									},
									{
										selector	: "js-detalle-visor",
										name		: "detalleVisor",
									}
								],
							},
						},
						subscribes,
						modalOptions: [
							{
								selector			: "js-modal-add-visor",
								columnType			: "single",
								titulo				: "Agregar Nuevo Visor",
								cancelarSelector	: "js-add-visor-cancelar",
								aceptarSelector		: "js-add-visor-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema,
									id					: "visorForm",
									collection			: "Users",
									method				: "createNewUser",
									omitFields			: "",
									reset				: true,
									submitClass			: "js-nuevo-visor-submit",
									fields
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
