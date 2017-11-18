import { privateRoutes } from "../../router"

privateRoutes.route("/historialRemisiones", {
    name: "historialRemisiones",
    eventClass: "historialRemisiones",
    // params: {
 //  		idLiga: {
 //  			collection	: "Users",
 //  			query		: "userId",
 //  			field		: "idLiga",
 //  		},
 //  	},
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
            nav         : 'homeUser',
            content     : 'simpleListLayout',
            sideNav     : 'homeUserSideNav',
            contentData : {
                options: {
                    titleOptions: {
                        template    : "simpleListTitle",
                        title       : "HISTORIAL DE REMISIONES",
                    },
                    content: {
                            contentType : "table",
                            collection  : "Remisiones",
                            contentOptions: {
                                table           : "RemisionHistorial",
                                id              : "RemisionList",
                                selector        : {
									// estado: {$in: [1, 2]}
									estado: 2,
									entregado: true
								},
                                tabularOptions	: {
                                  events: [
                                    {
                                      selector	: "js-detalle-remision",
                                      name	: "detalleRemision",
                                    },
                                  ],
                                },
                            },
                            modalOptions: [
                            ],
                        },
                    },
                }
        })
        let title = "Tintorama"
        DocHead.setTitle(title)
    },
    subscriptions (routeParams, routeQuery) {},
  	triggersExit: [
  		(context, redirect) => {
  			BlazeLayout.reset()
  		}
  	]
})
