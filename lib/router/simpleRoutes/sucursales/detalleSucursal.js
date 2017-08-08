import { privateRoutes } from "../../router"

privateRoutes.route("/sucursales/:id", {
	name: "detalleSucursal",
	eventClass: "detalleSucursal",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	fixPorcentaje: function(e, instance) {
		const val = $('.autoform-porcentajeCobro').autoNumeric('getNumber')
		document.querySelector('.autoform-porcentajeCobro').value= numeral(val).format('0%')
	},
	asignarEtiquetaEvent: function (e, instance) {
		e.preventDefault();
		const modal = findOwnContext(document.querySelector('.js-modal-asignar-etiqueta'))
		modal.modalReady(true)
		$('.js-modal-asignar-etiqueta').openModal({
			ready() {
				modal.find('[name="idDia"]').value = instance.data.id
				modal.find('[name="idSucursal"]').value = FlowRouter.getParam("id")
			}
		});
	},
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					keyTable: true,
					titleOptions: {
						template	: "cardDetallePerfil",
						id			: routeParams.id,
						collection	: "Sucursales",
						cardOptions	: {
							title	: "nombre",
							subtitle: "telefono",
							icon	: true,
							options	: {
								titleFontSize	: '25px',
								titleFont		: "'Roboto Condensed', sans-serif",
								titleFontWeight	: "regular",
								titleColor		: '#400000',
								circleColor		: "#1E3447",
								iconType		: true,
								iconName		: 'mode_edit',
								iconHeight		: '24px',
								iconColor		: '#FFF',
								eventClass		: 'js-edit-sucursal',
								containerClass	: '.sucursal-title-card',
							}
						},
					},
					content: {
						tabs: [
							{
								selector	: "js-tab-etiquetas",
								tabId		: "tab-etiquetas",
								title		: "Etiquetas",
								contentType		: "table",
								contentOptions	: {
									table			: "Etiquetas",
									id				: "tabularEtiquetas",
									selector		: {idSucursal:routeParams.id},
									tabularOptions	: {
										addBtn: "js-tabular-add-etiqueta",
										events: [
											{
												selector	: "js-editar-etiqueta",
												modal		: "js-modal-add-etiqueta",
												edit		: true
											},
										],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [
									{
										selector			: "js-modal-add-etiqueta",
										columnType			: "single",
										titulo				: "Agregar Nueva Etiqueta",
										editTitulo			: "Editar Etiqueta",
										cancelarSelector	: "js-add-etiqueta-cancelar",
										aceptarSelector		: "js-add-etiqueta-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "Etiqueta",
											schemaUpdate		: "Etiqueta",
											id					: "autoFormEtiqueta",
											collection			: "Etiquetas",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: true,
											focus				: true,
											submitClass			: "js-nueva-etiqueta-submit",
											fields				: [
												"color",
												"colorHex",
												"numeroConsecutivo",
											],
										},
									},
								],
							},
							{
								selector			: "js-tab-dias",
								tabId				: "tab-dias",
								title				: "Días",
								contentType			: "cards",
								collection			: "Dias",
								// serverQuery			: {
								// 	jugadores: 10,
								// },
								serverProjection	: {},
								query				: {},
								projection			: {},
								searchFields		: [
									"nombre",
								],
								contentOptions: {
									cardEventClass		: "asignar-etiqueta-dia",
									circleColor			: "#777777",
									iconType			: true,
									iconName			: 'today',
									iconHeight			: '26px',
									iconColor			: '#dddddd',
									titleFontSize		: '20px',
									titleFont			: "'Open Sans', sans-serif",
									titleFontWeight		: 'lighter',
									titleColor			: 'brown',
									onHover				: false,
									// onHoverCircleColor	: '#cccccc',
									// onHoverIcontype		: true,
									// onHoverIconName		: 'settings',
									// onHoverIconHeight	: '25px',
									// onHoverIconColor	: '#777777',
									// onHoverEventClass	: 'asignar-etiqueta-dia',
									// subTitleFontSize	: '10px',
									// subTitleFontWeight	: 'bold',
									// subTitleColor		: '#4DD0E1',
									// containerClass		: '.card-list-klass-2',
									cardTitle			: "nombre",
									// cardSubtitle		: "",
									cardId				: "_id",
									// cardSearch			: "js-card-test-search",
									// cardAdd				: "js-card-test-add",
									customEvent			: "asignarEtiquetaEvent",
									// routeName			: "testRoute",
									// routeParams			: {
									// 	id: "id",
									// 	name: "title",
									// },
								},
								modalOptions: {
									selector			: "js-modal-asignar-etiqueta",
									columnType			: "single",
									titulo				: "Asignar Etiqueta",
									editTitulo			: "Asignar Etiqueta",
									cancelarSelector	: "js-asignar-etiqueta-cancelar",
									aceptarSelector		: "js-asignar-etiqueta-aceptar",
									openOptions			: "",
									closeOptions		: "",
									autoForm			: {
										schema				: "etiquetaDia",
										schemaUpdate		: "etiquetaDia",
										id					: "autoFormEtiquetaDia",
										collection			: "Sucursales",
										method				: "autoAsignarEtiqueta",
										methodUpdate		: "autoAsignarEtiquetaUpdate",
										omitFields			: "",
										omitFieldsUpdate	: [],
										reset				: true,
										focus				: true,
										submitClass			: "js-asignar-etiqueta-submit",
										fields				: [
											"idEtiqueta",
											"idDia",
											"idSucursal",
										],
									},
								},
								events: [
									// {
									// 	eventName		: "click .asignar-etiqueta-dia",
									// 	eventFunction	: "asignarEtiquetaEvent",
									// },
								],
							},
							// {
							// 	selector		: "js-tab-dias",
							// 	tabId			: "tab-dias",
							// 	title			: "Dias",
							// 	contentType		: "custom",
							// 	contentOptions	: {idSucursal:routeParams.id},
							// 	contentTemplate	: "tabDias",
							// 	modalOptions	: [
							// 		{
							// 			selector			: "js-modal-asignar-etiqueta",
							// 			columnType			: "single",
							// 			titulo				: "Asignar Etiqueta",
							// 			editTitulo			: "Asignar Etiqueta",
							// 			cancelarSelector	: "js-asignar-etiqueta-cancelar",
							// 			aceptarSelector		: "js-asignar-etiqueta-aceptar",
							// 			// openReady			: "fixPorcentaje",
							// 			openOptions			: "",
							// 			closeOptions		: "",
							// 			autoForm			: {
							// 				schema				: "etiquetaDia",
							// 				schemaUpdate		: "etiquetaDia",
							// 				id					: "autoFormEtiquetaDia",
							// 				collection			: "Sucursales",
							// 				method				: "autoFormInsert",
							// 				methodUpdate		: "autoFormUpdate",
							// 				omitFields			: "",
							// 				omitFieldsUpdate	: [],
							// 				reset				: true,
							// 				focus				: true,
							// 				submitClass			: "js-asignar-etiqueta-submit",
							// 				fields				: [
							// 					"idEtiqueta",
							// 				],
							// 			},
							// 		},
							// 	],
							// },
							{
								selector	: "js-tab-serviciosSucursal",
								tabId		: "tab-serviciosSucursal",
								title		: "Servicios",
								contentType		: "table",
								contentOptions	: {
									table			: "ServiciosSucursal",
									id				: "tabularServiciosSucursal",
									selector		: {idSucursal:routeParams.id},
									tabularOptions	: {
										addBtn: "js-tabular-add-servicioSucursal",
										events: [
											{
												selector	: "js-editar-servicioSucursal",
												modal		: "js-modal-add-servicioSucursal",
												edit		: true
											},
										],
										keyTable: "events[0]",
									},
								},
								modalOptions	: [
									{
										selector			: "js-modal-add-servicioSucursal",
										columnType			: "single",
										titulo				: "Agregar Nuevo Servicio",
										editTitulo			: "Editar Servicio",
										cancelarSelector	: "js-add-servicioSucursal-cancelar",
										aceptarSelector		: "js-add-servicioSucursal-aceptar",
										openReady			: "fixPorcentaje",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "ServicioSucursal",
											schemaUpdate		: "ServicioSucursal",
											id					: "autoFormServicioSucursal",
											collection			: "ServiciosSucursal",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: true,
											focus				: true,
											submitClass			: "js-nuevo-servicioSucursal-submit",
											fields				: [
												"idServicio",
												"porcentajeCobro",
												"dias",
											],
										},
									},
								],
							}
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
