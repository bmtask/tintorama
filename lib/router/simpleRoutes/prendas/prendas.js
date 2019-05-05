import { privateRoutes } from "../../router"

privateRoutes.route("/productosyservicios", {
	name: "prendas",
	sideNavTitle: "Productos y Servicios",
	iconType: true,
	icon: "local_laundry_service",
	eventClass: "prendas",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	// eliminarPrenda: function (e, instance) {
	// 	e.preventDefault()
	// 	const id = {_id:instance.dataContext()._id}
	// 	Meteor.call("eliminarPrenda", id, function (e, r) {
	// 		if (e) {
	// 			Materialize.toast(e.reason, 3000, 'red')
	// 		} else {
	// 			Materialize.toast('La prenda se ha eliminado exitosamente.', 2000, 'green')
	// 			$('.js-modal-eliminar-prenda').closeModal();
	// 		}
	// 	})
	// },
	fixPorcentaje: function(e, instance) {
		const val = $('.autoform-porcentajeCobro').autoNumeric('getNumber')
		document.querySelector('.autoform-porcentajeCobro').value= numeral(val).format('0%')
	},
	closeDeleteModalPrenda: function (e, instance) {
		e.preventDefault()
		$('.js-modal-eliminar-prenda').closeModal();
	},
	eliminarCategoria: function (e, instance) {
		e.preventDefault()
		const id = {_id:instance.dataContext()._id}
		Meteor.call("eliminarCategoria", id, function (e, r) {
			if (e) {
				Materialize.toast(e.reason, 3000, 'red')
			} else {
				Materialize.toast('La categoría se ha eliminado exitosamente.', 2000, 'green')
				$('.js-modal-eliminar-categoria').closeModal();
			}
		})
	},
	closeDeleteModalCategoria: function (e, instance) {
		e.preventDefault()
		$('.js-modal-eliminar-categoria').closeModal();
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
						{
							name		: "subCategorias",
							collection	: "Categorias",
							query		: {},
							projection	: {},
						},
						// {
						// 	name		: "subPrendas",
						// 	collection	: "Prendas",
						// 	query		: {},
						// 	projection	: {},
						// },
					],
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Productos y Servicios",
					},
					content: {
						tabs: [
							{
								selector	: "js-tab-categorias",
								tabId		: "tab-categorias",
								title		: "Categorías",
								contentType		: "table",
								contentOptions	: {
									table			: "Categorias",
									id				: "tabularCategorias",
									selector		: {},
									tabularOptions	: {
										addBtn: "js-tabular-add-categoria",
										events: [
											{
												selector	: "js-editar-categoria",
												modal		: "js-modal-add-categoria",
												edit		: true
											},
											{
												selector	: "js-eliminar-categoria-modal",
												modal		: "js-modal-eliminar-categoria"
											}
										],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [
									{
										selector            : "js-modal-eliminar-categoria",
										columnType          : "single",
										titulo              : "Eliminar Categoría",
										textContent         : "¿Realmente deseas eliminar esta categoría?",
										cancelarSelector    : "js-modal-tabular-cancelar",
										cancelarEvent       : "closeDeleteModalCategoria",
										aceptarSelector     : "js-modal-tabular-aceptar",
										aceptarEvent        : "eliminarCategoria",
										openOptions         : "",
										closeOptions        : "",
									},
									{
										selector			: "js-modal-add-categoria",
										columnType			: "single",
										titulo				: "Agregar Nueva Categoría",
										editTitulo			: "Editar Categoría",
										cancelarSelector	: "js-add-categoria-cancelar",
										aceptarSelector		: "js-add-categoria-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "Categoria",
											schemaUpdate		: "Categoria",
											id					: "autoFormCategoria",
											collection			: "Categorias",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdateCategorias",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: true,
											focus				: true,
											submitClass			: "js-nueva-categoria-submit",
											fields				: [
												"nombre",
												"sigla"
											],
										},
									},
								],
							},
							{
								selector	: "js-tab-prendas",
								tabId		: "tab-prendas",
								title		: "Prendas",
								contentType		: "table",
								contentOptions	: {
									table			: "Prendas",
									id				: "tabularPrendas",
									selector		: {},
									tabularOptions	: {
										addBtn: "js-tabular-add-prenda",
										events: [
											{
												selector	: "js-editar-prenda",
												modal		: "js-modal-add-prenda",
												edit		: true
											},
											{
												selector	: "js-eliminar-prenda-modal",
												modal		: "js-modal-eliminar-prenda",
											}
										],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [
									{
										selector            : "js-modal-eliminar-prenda",
										columnType          : "single",
										titulo              : "Eliminar Prenda",
										textContent         : "¿Realmente deseas eliminar esta prenda?",
										cancelarSelector    : "js-modal-tabular-cancelar",
										cancelarEvent       : "closeDeleteModalPrenda",
										aceptarSelector     : "js-modal-tabular-aceptar",
										aceptarEvent        : "eliminarPrenda",
										openOptions         : "",
										closeOptions        : "",
									},
									{
										selector			: "js-modal-add-prenda",
										columnType			: "single",
										titulo				: "Agregar Nueva Prenda",
										editTitulo			: "Editar Prenda",
										cancelarSelector	: "js-add-prenda-cancelar",
										aceptarSelector		: "js-add-prenda-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "Prenda",
											schemaUpdate		: "Prenda",
											id					: "autoFormPrenda",
											collection			: "Prendas",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: true,
											focus				: true,
											submitClass			: "js-nueva-prenda-submit",
											fields				: [
												"idCategoria",
												"nombre",
												"cantidad",
												"precio",
											],
											updateFields		: [
												"nombre",
												"cantidad",
												"precio",
											],
										},
									},
								],
							},
							{
								selector	: "js-tab-servicios",
								tabId		: "tab-servicios",
								title		: "Servicios",
								contentType		: "table",
								contentOptions	: {
									table			: "Servicios",
									id				: "tabularServicios",
									selector		: {},
									tabularOptions	: {
										addBtn: "js-tabular-add-servicio",
										events: [
											{
												selector	: "js-editar-servicio",
												modal		: "js-modal-add-servicio",
												edit		: true
											},
										],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [
									{
										selector			: "js-modal-add-servicio",
										columnType			: "single",
										titulo				: "Agregar Nueva Servicio",
										editTitulo			: "Editar Servicio",
										cancelarSelector	: "js-add-servicio-cancelar",
										aceptarSelector		: "js-add-servicio-aceptar",
										openReady			: "fixPorcentaje",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "Servicio",
											schemaUpdate		: "Servicio",
											id					: "autoFormServicio",
											collection			: "Servicios",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: true,
											focus				: true,
											submitClass			: "js-nueva-servicio-submit",
											fields				: [
												"nombre",
												"siglas",
												"porcentajeCobro",
												"dias",
												"etiquetaRoja",
											],
										},
									},
								],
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
