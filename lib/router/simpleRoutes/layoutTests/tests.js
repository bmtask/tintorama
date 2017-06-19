import { privateRoutes } from "../../router"

privateRoutes.route("/tests", {
	name: "tests",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	cardEvent: function (e, instance) {
		e.preventDefault()
		// console.log(e)
		// console.log(instance)
	},
	customTabularEvent: function (e, instance) {
		e.preventDefault()
		console.log(e)
		console.log(this)
		console.log(instance)
	},
	customEvent: function (e, instance) {
		e.preventDefault()
		console.log(e, this, instance)
		Materialize.toast('Event', 2500, 'blue')
	},
	modalAceptarEvent: function (e, instance) {
		e.preventDefault()
		console.log(e, this, instance)
		Materialize.toast('Event', 2500, 'blue')
	},
	modalCancelarEvent: function (e, instance) {
		e.preventDefault()
		console.log(e, this, instance)
		Materialize.toast('Event', 2500, 'red')
		$(`.${this.options.selector}`).closeModal(eval(this.options.closeOptions))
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
						reactiveTabs: true,
						tabs: [
							{
								selector			: "js-tab-cards",
								tabId				: "tab-cards",
								title				: "Cards",
								contentType			: "cards",
								collection			: "Tests",
								serverQuery			: {
									jugadores: 10,
								},
								serverProjection	: {},
								query				: {},
								projection			: {},
								searchFields		: [
									"nombre",
								],
								contentOptions: {
									cardEventClass		: "andoni-prueba-aal",
									circleColor			: "#AD1457",
									iconType			: true,
									iconName			: 'android',
									iconHeight			: '36px',
									iconColor			: '#ccff90',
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
									// routeName			: "testRoute",
									// routeParams			: {
									// 	id: "id",
									// 	name: "title",
									// },
								},
								modalOptions: {
									selector			: "js-modal-test",
									columnType			: "single",
									titulo				: "Test Title",
									// textContent			: "¿Deseas hacer algo?",
									cancelarSelector	: "js-modal-test-cancelar",
									aceptarSelector		: "js-modal-test-aceptar",
									openOptions			: "",
									closeOptions		: "",
									autoForm			: {
										schema				: "nuevoTest",
										schemaUpdate		: "nuevoTest",
										id					: "autoFormNuevoTest",
										collection			: "Tests",
										method				: "autoFormInsert",
										methodUpdate		: "autoFormUpdate",
										omitFields			: "",
										omitFieldsUpdate	: ["cosa"],
										reset				: true,
										submitClass			: "js-nuevo-deporte-submit",
										fields				: [
											"nombre",
											"jugadores",
										],
									},
								},
								events: [
									{
										eventName		: "click .andoni-prueba-aal",
										eventFunction	: "customEvent",
									},
								],
							},
							{
								selector	: "js-tab-table",
								tabId		: "tab-table",
								title		: "Table",
								contentType	: "table",
								collection	: "Tests",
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
												modal		: "js-modal-custom-event",
											},
										],
									},
								},
								modalOptions: [
									{
										selector			: "js-modal-test-tabular",
										columnType			: "single",
										titulo				: "Test Tabular Add",
										// textContent			: "¿Deseas hacer algo?",
										cancelarSelector	: "js-modal-tabular-cancelar",
										aceptarSelector		: "js-modal-tabular-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "nuevoTest",
											schemaUpdate		: "nuevoTest",
											id					: "autoFormNuevoTestTabular",
											collection			: "Tests",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: ["cosa"],
											reset				: true,
											submitClass			: "js-nuevo-deporte-submit-tabular",
											fields				: [
												"nombre",
												"jugadores",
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
							{
								selector			: "js-tab-cards-2",
								tabId				: "tab-cards-2",
								title				: "Cards 2",
								content: [
									{
										reactiveTab			: true,
										selector			: "js-tab-cards-2",
										tabId				: "tab-cards-2",
										title				: "Cards 2",
										contentType			: "cards",
										collection			: "Tests",
										serverQuery			: {
											jugadores: 12,
										},
										serverProjection	: {},
										query				: {},
										projection			: {},
										searchFields		: [
											"nombre",
										],
										contentOptions: {
											cardEventClass		: "andoni-prueba-aal-2",
											circleColor			: "#AD1457",
											iconType			: true,
											iconName			: 'android',
											iconHeight			: '36px',
											iconColor			: '#ccff90',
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
											onHoverEventClass	: 'andoni-prueba-edit-aal-2',
											subTitleFontSize	: '10px',
											subTitleFontWeight	: 'bold',
											subTitleColor		: '#4DD0E1',
											containerClass		: '.card-list-klass-3',
											cardTitle			: "nombre",
											cardSubtitle		: "jugadores",
											cardId				: "_id",
											cardSearch			: "js-card-test-search-2",
											cardAdd				: "js-card-test-add-2",
											// customEvent			: "cardEvent",
											routeName			: "testRoute",
											routeParams			: {
												id: "id",
												name: "title",
											},
										},
										modalOptions: {
											selector			: "js-modal-test-2",
											columnType			: "single",
											titulo				: "Test Title",
											// textContent			: "¿Deseas hacer algo?",
											cancelarSelector	: "js-modal-test-cancelar-2",
											aceptarSelector		: "js-modal-test-aceptar-2",
											openOptions			: "",
											closeOptions		: "",
											autoForm			: {
												schema				: "nuevoTest",
												schemaUpdate		: "nuevoTest",
												id					: "autoFormNuevoTestMulti",
												collection			: "Tests",
												method				: "autoFormInsert",
												methodUpdate		: "autoFormUpdate",
												omitFields			: "",
												omitFieldsUpdate	: ["cosa"],
												reset				: true,
												submitClass			: "js-nuevo-deporte-submit-2",
												fields				: [
													"nombre",
													"jugadores",
												],
											},
										},
									},
									{
										contentType		: "custom",
										contentTemplate	: "simpleListTitle",
										contentOptions	: {
											template	: "simpleListTitle",
											title		: "Test Cards List",
										},
									},
								],
							},
						],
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
