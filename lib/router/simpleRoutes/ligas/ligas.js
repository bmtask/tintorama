import { privateRoutes } from "../../router"

privateRoutes.route("/ligas", {
	name: "ligas",
	sideNavTitle: "Ligas",
	iconType: false,
	icon: "shield",
	eventClass: "ligas",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	verDivisiones (e, instance) {
		e.preventDefault()
		FlowRouter.go('divisiones', { id: this.self._id })
	},
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav         : 'homeUser',
			content     : 'simpleListLayout',
			sideNav     : 'homeUserSideNav',
			contentData : {
				options: {
					titleOptions: {
						template    : "simpleListTitle",
						title       : "Ligas",
					},
					content: {
						contentType : "table",
						contentOptions: {
							table           : "Ligas",
							id              : "LigasList",
							selector        : {},
							tabularOptions	: {
								addBtn: "js-tabular-add-liga",
								events: [
									{
										selector	: "js-modal-ligas-tabular-edit",
										modal		: "js-modal-ligas-tabular-ligas",
										edit		: true,
									},
									{
										selector	: "js-liga-detalle",
										name		: "verDivisiones",
									},
								],
							},
						},
						subscribes			: [
							{
								name		: "subDeportes",
								collection	: "Deportes",
								query		: {},
								projection	: {},
							},
						],
						modalOptions: [
							{
								selector            : "js-modal-ligas-tabular-ligas",
								columnType          : "double",
								titulo              : "Agregar Liga",
								editTitulo          : "Editar Liga",
								cancelarSelector    : "js-modal-tabular-cancelar",
								aceptarSelector     : "js-modal-tabular-aceptar",
								openOptions         : "",
								closeOptions        : "",
								autoForm            : {
									schema              : "Liga",
									schemaUpdate        : "Liga",
									id                  : "autoFormInsertLiga",
									collection          : "Ligas",
									method              : "autoFormInsert",
									methodUpdate        : "autoFormUpdate",
									omitFields          : "",
									omitFieldsUpdate    : [],
									reset               : false,
									submitClass         : "js-nueva-liga-submit-tabular",
									fields              : [
										"idDeporte",
										"nombre",
										"contacto",
										"telefono",
										"imagen",
									],
								},
							},
						],
					},
				},
			}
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
