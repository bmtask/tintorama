import { privateRoutes } from "../../router"

privateRoutes.route("/sucursales", {
	name: "sucursales",
	sideNavTitle: "Sucursales",
	iconType: true,
	icon: "store_mall_directory",
	eventClass: "sucursales",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	detalleSucursal: function (e, instance) {
		e.preventDefault()
		const id = {id:instance.data.self._id}
		FlowRouter.go ("detalleSucursal", id)
	},
	modalReady (instance) {
		instance.find('.js-id-matriz').setAttribute('isrequired', true)
		if (instance.editAutoForm() && instance.doc() && instance.doc().matriz) {
			instance.find('.js-id-matriz').classList.add('hide-input')
		}
	},
	checkMatriz (e, instance) {
		const modal = findParentContext('Template.proyectoModal', instance.view),
			select = modal.find('.js-id-matriz')
		if (!e.currentTarget.checked) {
			select.classList.remove('hide-input')
		} else {
			select.classList.add('hide-input')
			select.value = ""
			$(select.querySelector('select')).materialSelect({
				label: true,
				labelPosition: "top",
			})
		}
	},
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					keyTable: true,
					styles: [
						'sucursalesStyles',
					],
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Sucursales",
					},
					content: {
						contentType		: "table",
						contentOptions	: {
							table			: "Sucursales",
							id				: "tabularSucursales",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-sucursal",
								events: [
									{
										selector	: "js-edit-sucursal",
										modal		: "js-modal-add-sucursal",
										edit		: true
									},
									{
										selector	: "js-detalle-sucursal",
										name		: "detalleSucursal"
									},
								],
								keyTable: "events[0]",
							},
						},
						modalOptions: [
							{
								selector			: "js-modal-add-sucursal",
								columnType			: "double",
								titulo				: "Agregar Nuevo Sucursal",
								editTitulo			: "Editar Sucursal",
								cancelarSelector	: "js-add-sucursal-cancelar",
								aceptarSelector		: "js-add-sucursal-aceptar",
								openOptions			: "",
								openReady			: "modalReady",
								openComplete		: "",
								closeOptions		: "",
								closeComplete		: "",
								autoForm			: {
									schema				: "Sucursal",
									schemaUpdate		: "SucursalUpdate",
									id					: "autoFormSucursal",
									collection			: "Sucursales",
									method				: "autoFormInsert",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [],
									reset				: true,
									focus				: true,
									submitClass			: "js-nuevo-sucursal-submit",
									fields				: [
										"nombre",
										"siglas",
										"maxRenglones",
										"telefono",
										"direccion",
										"matriz",
										"idMatriz",
										"contrasena",
										"logo",
										"codigoPostal",
										"rfc",
										"razonSocial",
										"imagenFactura",
									],
									updateFields		: [
										"nombre",
										"siglas",
										"maxRenglones",
										"telefono",
										"direccion",
										"idMatriz",
										"contrasena",
										"logo",
										"codigoPostal",
										"rfc",
										"razonSocial",
										"imagenFactura",
									],
								},
								events: [
									{
										name		: "change [data-schema-key='matriz']",
										function	: "checkMatriz",
									},
								],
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
