import { privateRoutes } from "../../router"

privateRoutes.route("/clientes", {
	name: "clientes",
	sideNavTitle: "Clientes",
	iconType: false,
	icon: "address-book-o",
	eventClass: "clientes",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	detalleCliente: function (e, instance) {
		e.preventDefault()
		const id = {id:instance.data.self._id}
		FlowRouter.go ("detalleCliente", id)
	},
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					keyTable: true,
					subscribes			: [
						// {
						// 	name		: "subClientes",
						// 	collection	: "Clientes",
						// 	query		: {},
						// 	projection	: {},
						// },
					],
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Clientes",
					},
					content: {
						contentType		: "table",
						contentOptions	: {
							table			: "Clientes",
							id				: "tabularClientes",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-cliente",
								events: [
									{
										selector	: "js-edit-cliente",
										modal		: "js-modal-add-cliente",
										edit		: true
									},
									{
										selector : "js-detalle-cliente",
										name : "detalleCliente"
									},
								],
								keyTable: "events[0]",
							},
						},
						modalOptions	: [
							{
								selector			: "js-modal-add-cliente",
								columnType			: "double",
								titulo				: "Agregar Nuevo Cliente",
								editTitulo			: "Editar Cliente",
								cancelarSelector	: "js-add-cliente-cancelar",
								aceptarSelector		: "js-add-cliente-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema				: "Cliente",
									schemaUpdate		: "Cliente",
									id					: "autoFormCliente",
									collection			: "Clientes",
									method				: "autoFormInsert",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [],
									reset				: true,
									focus				: true,
									submitClass			: "js-nuevo-cliente-submit",
									fields				: [
										"nombre",
										"apellido",
										"telefono",
										"correo",
										"rfc",
										"razonSocial",
										"nombreComercial",
										"calle",
										"numeroExterior",
										"numeroInterior",
										"colonia",
										"municipio",
										"estado",
										"codigoPostal",
										"chofer",
										// "pais",
										"nota",
									],
								},
							},
						],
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
