import { privateRoutes } from "../../router"

privateRoutes.route("/ligas/:id/divisiones", {
    name: "divisiones",
    sideNavTitle: "Divisiones",
    iconType: false,
    icon: "sitemap",
    eventClass: "divisiones",
	sideName: ['ligas', 'divisiones'],
	params: {
		id: {
			collection	: "Users",
			query		: "userId",
			field		: "idLiga",
		},
	},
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
						title		: "Divisiones",
					},
					content: {
						contentType			: "cards",
						collection			: "Divisiones",
						serverQuery			: {
							idLiga: routeParams.id,
						},
						serverProjection	: {},
						query				: {},
						projection			: {},
						searchFields		: [
							"nombre",
						],
						contentOptions: {
							cardEventClass		: "andoni-prueba-aal",
							circleColor			: "#962D31",
							iconType			: true,
							iconName			: 'star',
							iconHeight			: '28px',
							iconColor			: '#FFF',
							titleFontSize		: '15px',
							titleFont			: "'Open Sans', sans-serif",
							titleFontWeight		: 'lighter',
							titleColor			: '#1E3447',
							onHover				: false,
							containerClass		: '.card-list-klass-2',
							cardTitle			: "nombre",
							cardId				: "_id",
							cardSearch			: "js-card-test-search",
							cardAdd				: "js-card-test-add",
							routeName			: "detalleDivision",
							routeParams			: {
								id: "idLiga",
								dId: "_id",
							}
						},
						modalOptions: {
							selector			: "js-modal-divisiones",
							columnType			: "single",
							titulo				: "Agregar División",
							editTitulo			: "Editar División",
							cancelarSelector	: "js-modal-division-cancelar",
							aceptarSelector		: "js-modal-division-aceptar",
							openOptions			: "",
							closeOptions		: "",
							autoForm			: {
								schema				: "Division",
								id					: "autoFormInsertDivision",
								collection			: "Tests",
								method				: "autoFormInsert",
								omitFields			: "",
								reset				: false,
								submitClass			: "js-nuevo-division-submit",
								fields				: [
									"nombre",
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
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
})
