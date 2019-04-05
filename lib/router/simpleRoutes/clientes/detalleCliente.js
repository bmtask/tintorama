import { privateRoutes } from "../../router"

privateRoutes.route("/detallecliente/:id", {
	name: "detalleCliente",
	eventClass: "detalleCliente",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	detalleRemision: function (e, instance) {
		let rId=this.self._id;
		window.localStorage.remisionAbierta = rId
		FlowRouter.go('remisiones');
    },
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					keyTable: true,
					titleOptions: {
						template	: "cardDetallePerfil",
						id			: routeParams.id,
						collection	: "Clientes",
						cardOptions	: {
							title	: "nombre",
							subtitle: "telefono",
							icon	: false,
							options	: {
								titleFontSize	: '25px',
								titleFont		: "'Ubuntu', sans-serif",
								titleFontWeight	: "regular",
								titleColor		: '#2A166F',
								containerClass	: '.cliente-title-card',
							}
						},
					},
					content: {
						tabs: [
							{
								selector		: "js-tab-resumenCliente",
								tabId			: "tab-resumenCliente",
								title			: "Resumen",
								contentType		: "custom",
								contentOptions	: {},
								contentTemplate	: "tabResumenCliente",
								modalOptions	: [],
							},
							{
								selector	: "js-tab-pendientesCliente",
								tabId		: "tab-pendientesCliente",
								title		: "Pendientes",
								contentType		: "table",
								contentOptions	: {
									table			: "RemisionClienteP",
									id				: "tabularRemisionClienteP",
									selector		: {
										idCliente: routeParams.id,
										$or:
											[
												{entregado: false},
												{estado: 1}
											],
										cancelado: { $ne: 1 } 
									},
									tabularOptions	: {
										events: [
											{
												selector	: "js-detalle-remision",
												name		: "detalleRemision"
											},
										],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [],
							},
							{
								selector	: "js-tab-historialCliente",
								tabId		: "tab-historialCliente",
								title		: "Historial",
								contentType		: "table",
								contentOptions	: {
									table			: "RemisionClienteH",
									id				: "tabularRemisionClienteH",
									selector        : {
										idCliente: routeParams.id,
										// entregado: true,
										// estado: 2
										estado: {$in: [1, 2]}
									},
									tabularOptions	: {
										events: [
											{
												selector	: "js-detalle-remision",
												name		: "detalleRemision"
											},
										],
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
