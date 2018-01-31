import { privateRoutes } from "../../router"
import {Collections} from "/lib/collections/schema.js"

privateRoutes.route("/facturasGlobales", {
    name: "facturasGlobales",
    sideNavTitle: "Facturas Globales",
    iconType: true,
    icon: "assignment",
    eventClass: "facturasGlobales",

	triggersEnter: [
		(context, redirect, stop) => {}
	],
  funcionLigaDetalle: function(){
    const id = {id:this.self._id}
    console.log(id);
    Meteor.call('cronJob_facturasGlobales', (error, result) => {
      if (error) {
        console.log(error)
        Materialize.toast(error.reason || error.error, 3500, 'toast-negative')
      } else {
        Materialize.toast('Facturas Globales Emitidas', 1500, 'green')
      }
    })
    // FlowRouter.go ("detalleSucursal", id)
  },
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav: "homeUser",
      content: "simpleListLayout",
			sideNav: 'homeUserSideNav',
      contentData	: {
				options: {
					keyTable: true,
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Facturas Globales",
					},
					content: {
						contentType		: "table",
            collection    : "FacturasGlobales",
						contentOptions	: {
							table			: "FacturasGlobales",
							id				: "tabularFacturasG",
							selector		: {},
							tabularOptions	: {
								// addBtn: "js-tabular-add-cliente",
								events: [
									{
										selector : "js-detalle-facturaG",
										name : "funcionLigaDetalle"
									},
								],
								keyTable: "events[0]",
							},
						},
						// modalOptions	: [
						// 	{
						// 		selector			: "js-modal-add-cliente",
						// 		columnType			: "double",
						// 		titulo				: "Agregar Nuevo Cliente",
						// 		editTitulo			: "Editar Cliente",
						// 		cancelarSelector	: "js-add-cliente-cancelar",
						// 		aceptarSelector		: "js-add-cliente-aceptar",
						// 		openOptions			: "",
						// 		closeOptions		: "",
						// 		autoForm			: {
						// 			schema				: "Cliente",
						// 			schemaUpdate		: "Cliente",
						// 			id					: "autoFormCliente",
						// 			collection			: "Clientes",
						// 			method				: "autoFormInsert",
						// 			methodUpdate		: "autoFormUpdate",
						// 			omitFields			: "",
						// 			omitFieldsUpdate	: [],
						// 			reset				: true,
						// 			focus				: true,
						// 			submitClass			: "js-nuevo-cliente-submit",
						// 			fields				: [
						// 				"nombre",
						// 				"apellido",
						// 				"telefono",
						// 				"correo",
						// 				"rfc",
						// 				"razonSocial",
						// 				"nombreComercial",
						// 				"calle",
						// 				"colonia",
						// 				"numeroExterior",
						// 				"numeroInterior",
						// 				"municipio",
						// 				"estado",
						// 				"codigoPostal",
						// 				// "pais",
						// 				"nota",
						// 			],
						// 		},
						// 	},
						// ],
					},
				},
			},
		})
		DocHead.setTitle('Facturas Globales')
	},
  subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
});
