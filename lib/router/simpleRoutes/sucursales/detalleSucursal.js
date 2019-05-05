import { privateRoutes } from "../../router"
import {Collections} from "/lib/collections/schema.js"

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
		// const sucursalSub = Meteor.subscribe('simplePublish', 'Sucursales', {_id: FlowRouter.getParam("id")})
		// Tracker.autorun( computation => {
		// 	if (sucursalSub.ready()) {
				sucursal = Collections.Sucursales.findOne({_id: FlowRouter.getParam("id")})
				modal.modalReady(true)
				$('.js-modal-asignar-etiqueta').openModal({
					ready() {
						const idDia = instance.data.id
						modal.find('[name="idDia"]').value = idDia
						modal.find('[name="idSucursal"]').value = FlowRouter.getParam("id")
						if (sucursal.etiquetas && sucursal.etiquetas[`${idDia}`]) {
							modal.find('[name="idEtiqueta"]').value = sucursal.etiquetas[`${idDia}`]
							const idEtiqueta = sucursal.etiquetas[`${idDia}`],
								etiqueta = Collections.Etiquetas.findOne({_id: idEtiqueta})
							Materialize.toast(etiqueta.color, 3000, 'black')
							$(modal.find('select.autoform-idEtiqueta')).materialSelect({
								label: true,
								labelPosition: "top",
							})
						}
					}
				});
		// 		computation.stop()
		// 		sucursalSub.stop()
		// 	}
		// })
	},
	blockSerSuc: function (e, instance) {
		e.preventDefault()
		const id = {_id:instance.dataContext()._id},
			data = {$set: {bloqueado: true}}
		Meteor.call('blockSerSuc', id, data, function (e, r) {
			if (e) {
				Materialize.toast('Hubo un error al bloquear el servicio', 3000, 'red')
			} else {
				$('.js-modal-bloquear-servicio').closeModal()
			}
		})
	},
	unblockSerSuc: function (e, instance) {
		e.preventDefault()
		const id = {_id:instance.dataContext()._id},
			data = {$set: {bloqueado: false}}
		Meteor.call('blockSerSuc', id, data, function (e, r) {
			if (e) {
				Materialize.toast('Hubo un error al desbloquear el servicio', 3000, 'red')
			} else {
				$('.js-modal-desbloquear-servicio').closeModal()
			}
		})
	},
	action (routeParams, routeQuery) {
		let quack = "reddo"
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					keyTable: true,
					subscribes			: [
						// {
						// 	name		: "subPrendas",
						// 	collection	: "Prendas",
						// 	query		: {},
						// 	projection	: {},
						// },
						// {
						// 	name		: "subServicios",
						// 	collection	: "Servicios",
						// 	query		: {},
						// 	projection	: {},
						// },
						// {
						// 	name		: "subSucursales",
						// 	collection	: "Sucursales",
						// 	query		: {},
						// 	projection	: {},
						// },
					],
					titleOptions: {
						template	: "cardDetallePerfil",
						id			: routeParams.id,
						collection	: "Sucursales",
						cardOptions	: {
							title	: "nombre",
							subtitle: "telefono",
							icon	: false,
							options	: {
								titleFontSize	: '25px',
								titleFont		: "'Ubuntu', sans-serif",
								titleFontWeight	: "regular",
								titleColor		: '#2A166F',
								containerClass	: '.sucursal-title-card',
							}
						},
					},
					content: {
						tabs: [
							{
								selector	: "js-tab-etiquetas",
								tabId		: "tab-etiquetas",
								title		: " 1- Etiquetas",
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
												"numerosConsecutivos"
											],
										},
									},
								],
							},
							{
								selector			: "js-tab-dias",
								tabId				: "tab-dias",
								title				: "2- Días",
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
									cardTitle			: "nombre",
									cardId				: "_id",
									customEvent			: "asignarEtiquetaEvent",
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
								events: [],
							},
							{
								selector	: "js-tab-prendasSucursal",
								tabId		: "tab-prendasSucursal",
								title		: "3- Prendas",
								contentType		: "table",
								contentOptions	: {
									table			: "PrendasSucursal",
									id				: "tabularPrendasSucursal",
									selector		: {idSucursal:routeParams.id},
									tabularOptions	: {
										excelBtn	: 'genericExcelDownload',
										events: [
											// {
											// 	selector	: "js-bloquear-serSuc",
											// 	modal		: "js-modal-bloquear-servicio",
											// },
											// {
											// 	selector	: "js-desbloquear-serSuc",
											// 	modal		: "js-modal-desbloquear-servicio",
											// },
											{
												selector	: "js-editar-prendaSucursal",
												modal		: "js-modal-add-prendaSucursal",
												edit		: true
											},
										],
										keyTable	: "events[0]",
									},
								},
								modalOptions	: [
									{
										selector			: "js-modal-add-prendaSucursal",
										columnType			: "single",
										titulo				: "Agregar Nueva Prenda",
										editTitulo			: "Editar Prenda",
										cancelarSelector	: "js-add-prendaSucursal-cancelar",
										aceptarSelector		: "js-add-prendaSucursal-aceptar",
										openReady			: "",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "PrendaSucursal",
											schemaUpdate		: "PrendaSucursal",
											id					: "autoFormPrendaSucursal",
											collection			: "PrendasSucursal",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: true,
											focus				: true,
											submitClass			: "js-nuevo-prendaSucursal-submit",
											fields				: [
												"idPrenda",
												"precio",
											],
											updateFields		: [
												"precio",
											],
										},
									},
								],
							},
							{
								selector	: "js-tab-serviciosSucursal",
								tabId		: "tab-serviciosSucursal",
								title		: "4- Servicios",
								contentType		: "table",
								contentOptions	: {
									table			: "ServiciosSucursal",
									id				: "tabularServiciosSucursal",
									selector		: {idSucursal:routeParams.id},
									tabularOptions	: {
										events: [
											{
												selector	: "js-bloquear-serSuc",
												modal		: "js-modal-bloquear-servicio",
											},
											{
												selector	: "js-desbloquear-serSuc",
												modal		: "js-modal-desbloquear-servicio",
											},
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
											updateFields		: [
												"porcentajeCobro",
												"dias",
											],
										},
									},
									{
										selector			: "js-modal-bloquear-servicio",
										columnType			: "single",
										titulo				: "Bloquear Servicio",
										textContent			: [
											"Estas a punto de bloquear un servicio.",
											"¿Estás seguro?",
										],
										cancelarSelector	: "js-modal-bloquear-cancelar",
										aceptarSelector		: "js-modal-bloquear-aceptar",
										aceptarEvent		: "blockSerSuc",
										openOptions			: "",
										closeOptions		: "",
									},
									{
										selector			: "js-modal-desbloquear-servicio",
										columnType			: "single",
										titulo				: "Desbloquear Servicio",
										textContent			: [
											"Estas a punto de desbloquear un servicio.",
											"¿Estás seguro?",
										],
										cancelarSelector	: "js-modal-desbloquear-cancelar",
										aceptarSelector		: "js-modal-desbloquear-aceptar",
										aceptarEvent		: "unblockSerSuc",
										openOptions			: "",
										closeOptions		: "",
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
