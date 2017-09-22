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
    // detalleRemision: function (e, instance) {
	// 	let rId=this.self._id;
	// 	window.localStorage.remisionAbierta = rId
	// 	FlowRouter.go('remisiones');
    // },
	subscriptions (routeParams, routeQuery) {
		this.register('remisionesAll', Meteor.subscribe('remisionesAll'))
	},
    action (routeParams, routeQuery) {
		Tracker.autorun( computation => {
			let listaIdRemisiones = []
			let rems = Collections.Remisiones.find({ entregado: false }).fetch()
			for (x of rems) {
				listaIdRemisiones.push(x._id)
			}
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
									idRemision: {$in:listaIdRemisiones}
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
			if (listaIdRemisiones>=1) {
				computation.stop()
			}
		})
        let title = "Tintorama"
        DocHead.setTitle(title)
    },
  	triggersExit: [
  		(context, redirect) => {
  			BlazeLayout.reset()
  		}
  	]
})
