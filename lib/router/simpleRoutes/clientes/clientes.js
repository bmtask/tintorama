import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/clientes", {
	name: "clientes",
	sideNavTitle: "Clientes",
	iconType: true,
	icon: "person",
	eventClass: "clientes",
	bloquearUser: blockUnblockField,
	desbloquearUser: blockUnblockField,
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	// keyTable () {
	// 	let dt = $('table#tabularClientes').DataTable()
	// 	console.log(table)
	// },
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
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
									// {
									// 	event		: "click table#tabularClientes",
									// 	name		: "keyTable",
									// },
								],
								keyTable: {
									edit: "events[0]",
								},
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
										"rfc",
										"razonSocial",
										"nombreComercial",
										"direccion",
										"numeroExterior",
										"numeroInterior",
										"municipio",
										"estado",
										"pais",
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
