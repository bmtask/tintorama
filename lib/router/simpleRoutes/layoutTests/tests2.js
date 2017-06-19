import { privateRoutes } from "../../router"

privateRoutes.route("/tests2", {
	name: "tests2",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	cardEvent (e, instance) {
		e.preventDefault()
		Materialize.toast('Event card', 2500, 'green')
	},
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Tests Reactive Tabs",
					},
					content: {
						selector			: "js-tab-cards",
						title				: "Cards",
						contentType			: "cards",
						collection			: "Tests",
						serverQuery			: {},
						serverProjection	: {},
						query				: {},
						projection			: {},
						searchFields		: [
							"nombre",
						],
						subscribes			: [
							{
								name		: "optsSub",
								collection	: "Options",
								query		: {},
								projection	: {},
							},
						],
						contentOptions: {
							cardEventClass		: "andoni-prueba-aal",
							circleColor			: "#AD1457",
							iconType			: true,
							iconName			: 'android',
							iconHeight			: '36px',
							iconColor			: '#CCFF90',
							titleFontSize		: '15px',
							titleFont			: "'Open Sans', sans-serif",
							titleFontWeight		: 'lighter',
							titleColor			: 'brown',
							onHover				: true,
							onHoverCircleColor	: '#0091ea',
							onHoverIcontype		: false,
							onHoverIconName		: 'snowflake-o',
							onHoverIconHeight	: '25px',
							onHoverIconColor	: '#8BC34A',
							onHoverEventClass	: 'andoni-prueba-edit-aal',
							subTitleFontSize	: '10px',
							subTitleFontWeight	: 'bold',
							subTitleColor		: '#4DD0E1',
							containerClass		: '.card-list-klass-2',
							cardTitle			: "nombre",
							cardSubtitle		: "jugadores",
							cardId				: "_id",
							cardSearch			: "js-card-test-search",
							cardAdd				: "js-card-test-add",
							customEvent			: "cardEvent",
						},
						modalOptions: {
							selector			: "js-modal-test",
							columnType			: "double",
							titulo				: "Test Title",
							cancelarSelector	: "js-modal-test-cancelar",
							aceptarSelector		: "js-modal-test-aceptar",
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
								omitFieldsUpdate	: ["cosa"],
								reset				: false,
								submitClass			: "js-nuevo-deporte-submit",
								fields				: [
									"nombre",
									"jugadores",
									// "fechaInicio",
									// "jornadas",
									"imagen",
								],
								updateFields		: [
									"nombre",
									"jugadores",
									// "fechaInicio",
									// "jornadas",
									"imagen",
								],
							},
						},
					},
				}
			}
		})
		let title = "DAM"
		DocHead.setTitle(title)
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {}
	]
})
