import { privateRoutes } from "../../router"
import {Collections} from "/lib/collections/schema.js"

privateRoutes.route("/inventario", {
    name: "inventario",
	sideNavTitle: "Inventario",
	iconType: false,
	icon: "cubes",
    eventClass: "inventario",
    triggersEnter: [
        (context, redirect, stop) => {}
    ],
	subscriptions (routeParams, routeQuery) {},
    action (routeParams, routeQuery) {
		// const remisionesSub = Meteor.subscribe('simplePublish', 'Remisiones', {entregado: false})
		// let listaIdRemisiones = []
		// Tracker.autorun( computation => {
		// 	if (remisionesSub.ready()) {
				// const rems = Collections.Remisiones.find({entregado: false}).fetch()
				// for (x of rems) {
				// 	listaIdRemisiones.push(x._id)
				// }
				// computation.stop()
				// remisionesSub.stop()
				const sucursal = window.localStorage.sucursal
				BlazeLayout.render('homeLayout', {
					nav         : 'homeUser',
					content     : 'simpleListLayout',
					sideNav     : 'homeUserSideNav',
					contentData : {
						options: {
							titleOptions: {
								template    : "simpleListTitle",
								title       : "INVENTARIO",
							},
							content: {
								contentType : "table",
								collection  : "PrendasRemision",
								contentOptions: {
									table           : "PrendaInventario",
									id              : "PrendaInventario",
									selector        : {
										// idRemision: {
										// 	// $in:listaIdRemisiones
										// }
                                        "idSucursal": sucursal,
                                        $and: [
                                            {
                                                $or: [
                                                    {
                                                        fechaPagado: {
                                                            $exists: false 
                                                        }
                                                    },
                                                    {
                                                        fechaPagado: null
                                                    }
                                                ]
                                            },
                                            {
                                                $or: [
                                                    {
                                                        fechaEntregada: {
                                                            $exists: false 
                                                        }
                                                    },
                                                    {
                                                        fechaEntregada: null
                                                    }
                                                ]
                                            },
                                            {
                                                folio: {
                                                    $exists: true
                                                }
                                            }
                                        ]
                                        // "fechaPagado": { $exists: false }
										// "remision.entregado": false
									},
									tabularOptions	: {
										events: [],
									},
								},
								modalOptions: [
								],
							},
						},
					}
				})
		// 	}
		// })

        let title = "Tintorama"
        DocHead.setTitle(title)
    },
  	triggersExit: [
  		(context, redirect) => {
  			BlazeLayout.reset()
  		}
  	]
})
