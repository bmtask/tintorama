import { privateRoutes } from "../../router"

privateRoutes.route("/pendientesRemisiones", {
    name: "pendientesRemisiones",
    eventClass: "pendientesRemisiones",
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
      // const sucursal = window.localStorage.sucursal
        BlazeLayout.render('homeLayout', {
            nav         : 'homeUser',
            content     : 'simpleListLayout',
            sideNav     : 'homeUserSideNav',
            contentData : {
                options: {
                    titleOptions: {
                        template    : "simpleListTitle",
                        title       : "REMISIONES PENDIENTES",
                    },
                    content: {
                            contentType : "table",
                            collection  : "Remisiones",
                            contentOptions: {
                                table           : "RemisionPendiente",
                                id              : "RemisionList",
                                selector        : {
                                  $or: [
                                    {entregado: false},
                                    {estado: 1}
                                  ],
                                  // idSucursal: sucursal,
                                },
                                tabularOptions	: {
                                  events: [
                                    {
                                      selector	: "js-detalle-remision",
                                      name	: "detalleRemision",
                                    },
                                  ],
                                  excelBtn: 'genericExcelDownload'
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
