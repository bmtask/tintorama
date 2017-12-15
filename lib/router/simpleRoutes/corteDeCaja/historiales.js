import { privateRoutes } from "../../router"

privateRoutes.route("/historiales", {
	name: "historiales",
	sideNavTitle: "Historiales",
	iconType: false,
	icon: "history",
	eventClass: "historiales",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	// fixPorcentaje: function(e, instance) {
	// 	const val = $('.autoform-porcentajeCobro').autoNumeric('getNumber')
	// 	document.querySelector('.autoform-porcentajeCobro').value= numeral(val).format('0%')
	// },
	// asignarEtiquetaEvent: function (e, instance) {
	// 	e.preventDefault();
	// 	const modal = findOwnContext(document.querySelector('.js-modal-asignar-etiqueta'))
	// 	modal.modalReady(true)
	// 	$('.js-modal-asignar-etiqueta').openModal({
	// 		ready() {
	// 			modal.find('[name="idDia"]').value = instance.data.id
	// 			modal.find('[name="idSucursal"]').value = FlowRouter.getParam("id")
	// 		}
	// 	});
	// },
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					keyTable: true,
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Historiales",
					},
					content: {
						tabs: [
							{
								selector	: "js-tab-historialPagos",
								tabId		: "tab-historialPagos",
								title		: "Pagos",
								contentType		: "table",
								contentOptions	: {
									table			: "Pago",
									id				: "tabularPago",
									selector		: {
										corteDeCaja	: true,
										idSucursal	: window.localStorage.sucursal
									},
									tabularOptions	: {
										events: [],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [],
							},
							{
								selector	: "js-tab-historialCortesDeCaja",
								tabId		: "tab-historialCortesDeCaja",
								title		: "Cortes de Caja",
								contentType		: "table",
								contentOptions	: {
									table			: "CorteDeCaja",
									id				: "tabularCorteDeCaja",
									selector		: {idSucursal: window.localStorage.sucursal},
									tabularOptions	: {
										events: [],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [],
							},
						]
					},
				},
			},
		})
		DocHead.setTitle('Tintorama')
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
})
