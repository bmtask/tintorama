import { privateRoutes } from "../../router"
import {Collections} from "/lib/collections/schema.js"

privateRoutes.route("/adeudoClientes", {
    name: "adeudoClientes",
	sideNavTitle: "Adeudos",
	iconType: true,
	icon: "assignment_late",
    eventClass: "adeudoClientes",
    triggersEnter: [
        (context, redirect, stop) => {}
    ],
	detalleCliente: function (e, instance) {
		e.preventDefault()
		const id = {id:instance.data.self._id}
		FlowRouter.go ("detalleCliente", id)
	},
	subscriptions (routeParams, routeQuery) {
		this.register('remisionesAll', Meteor.subscribe('remisionesAll'))
	},
    action (routeParams, routeQuery) {
		Tracker.autorun( computation => {
			let listaIdClientes = []
			let rems = Collections.Remisiones.find({ estado: 1 }).fetch()
			for (x of rems) {
				listaIdClientes.push(x.idCliente)
			}
			BlazeLayout.render('homeLayout', {
				nav         : 'homeUser',
				content     : 'simpleListLayout',
				sideNav     : 'homeUserSideNav',
				contentData : {
					options: {
						titleOptions: {
							template    : "simpleListTitle",
							title       : "Clientes con Adeudos",
						},
						content: {
							contentType : "table",
							collection  : "Clientes",
							contentOptions: {
								table           : "AdeudoClientes",
								id              : "AdeudoClientes",
								selector        : {
									_id: { $in: listaIdClientes }
								},
								tabularOptions	: {
									events: [
										{
											selector : "js-detalle-cliente-adeudo",
											name : "detalleCliente"
										}
									],
									keyTable: "events[0]",
								},
							},
							modalOptions: [
							],
						},
					},
				}
			})
			if (listaIdClientes>=1) {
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
