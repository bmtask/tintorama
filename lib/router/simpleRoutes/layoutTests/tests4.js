import { privateRoutes } from "../../router"

privateRoutes.route("/tests4", {
	name: "tests4",
	triggersEnter: [
		(context, redirect, stop) => {
			
		}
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
						title		: "Tests Tabular Events",
					},
					content: {
						contentType	: "table",
						// subscribes	: [
						// 	{
						// 		name		: "firstSub",
						// 		collection	: "Options",
						// 		query		: {},
						// 		projection	: {},
						// 	},
						// ],
						contentOptions: {
							table			: "Tests",
							id				: "TestsList",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-deporte",
								events: [
									{
										selector	: "js-view-detalle",
										name		: "customTabularEvent",
									},
									{
										selector	: "js-view-modal-test",
										modal		: "js-modal-test-tabular",
										edit		: true,
									},
								],
							},
						},
						modalOptions: [
							{
								selector			: "js-modal-test-tabular",
								columnType			: "single",
								titulo				: "Test Tabular Add",
								editTitulo			: "Test Tabular Edit",
								// textContent			: "¿Deseas hacer algo?",
								cancelarSelector	: "js-modal-tabular-cancelar",
								aceptarSelector		: "js-modal-tabular-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema				: "nuevoTestImagen",
									schemaUpdate		: "nuevoTestImagen",
									id					: "autoFormTestImagen",
									collection			: "Tests",
									method				: "autoFormInsert",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [],
									reset				: false,
									submitClass			: "js-nuevo-deporte-submit-tabular",
									fields				: [
										"nombre",
										"jugadores",
										"imagen",
									],
									updateFields		: [
										"nombre",
										"jugadores",
										"imagen",
									],
								},
							},
							{
								selector			: "js-modal-custom-event",
								columnType			: "single",
								titulo				: "Test Tabular Custom",
								textContent			: "¿Deseas hacer algo?",
								cancelarSelector	: "js-modal-tabular-cancelar-custom",
								cancelarEvent		: "modalCancelarEvent",
								aceptarSelector		: "js-modal-tabular-aceptar-custom",
								aceptarEvent		: "modalAceptarEvent",
								openOptions			: "",
								closeOptions		: `({
									complete: function () {
										console.log('this')
									}
								})`,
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
