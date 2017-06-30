import { privateRoutes } from "../../router"
import { Collections } from "/lib/collections/schema"

privateRoutes.route("/torneos/:id", {
	name: "detalleTorneo",
	sideName: "torneos",
	updateModals () {
		let context = findOwnContext(document.querySelector(".js-modal-equipo")),
			contextOther = findOwnContext(document.querySelector(".js-modal-partido"))
		FlowRouter.current().route.options.getEquipos.call(context, context)
		FlowRouter.current().route.options.getEquiposPartido.call(contextOther, contextOther)
	},
	cardsClientQuery (instance) {
		const torneo = Collections.Torneos.findOne({ _id: FlowRouter.getParam('id') }) || {},
			equipos = torneo.equipos || []
		return {
			_id: {
				$in: equipos
			}
		}
	},
	getEquipos (instance) {
		instance.torneo = new ReactiveField(Collections.Torneos.findOne({ _id: FlowRouter.getParam('id') }))
		instance.equipos = new ReactiveField(null)
		instance.equiposDivision = new ReactiveField([])
		instance.autorun(computation => {
			let torneo  = instance.torneo()
			if (torneo) {
				instance.equipos(Collections.Users.find({
					idDivision: instance.torneo().idDivision,
					_id: {
						$nin: instance.torneo().equipos || []
					}
				}).fetch())
				if (instance.equipos()) {
					let arr = [{
						label: "Escoger equipo",
						value: "",
						disabled: true,
					}]
					for (let i of instance.equipos()) {
						arr.push({
							value: i._id,
							label: i.profile.name,
						})
					}
					instance.equiposDivision(arr)
				}
			}
		})
	},
	getEquiposPartido (instance) {
		instance.torneo = new ReactiveField(Collections.Torneos.findOne({ _id: FlowRouter.getParam('id') }))
		instance.equipos = new ReactiveField(null)
		instance.equiposDivision = new ReactiveField([])
		instance.autorun(computation => {
			if (instance.torneo()) {
				instance.equipos(Collections.Users.find({ _id: { $in: instance.torneo().equipos || [] } }).fetch())
				if (instance.equipos()) {
					let arr = [{
						label: "Escoger equipo",
						value: "",
						disabled: true,
					}]
					for (let i of instance.equipos()) {
						arr.push({
							value: i._id,
							label: i.profile.name,
						})
					}
					instance.equiposDivision(arr)
				}
			}
		})
	},
	getVisores (instance) {
		instance.liga = new ReactiveField(Collections.Torneos.findOne({ _id: FlowRouter.getParam('id') }).idLiga)
		instance.visores = new ReactiveField(null)
		instance.visorLiga = new ReactiveField([])
		instance.autorun(computation => {
			if (instance.liga()) {
				instance.visores(Collections.Users.find({
					idLiga: instance.liga(),
					roles: {
						$in: ['visor']
					}
				}).fetch())
				if (instance.visores()) {
					let arr = [{
						label: "Escoger Visor del Partido",
						value: "",
						disabled: true,
					}]
					for (let i of instance.visores()) {
						arr.push({
							value: i._id,
							label: i.profile.name,
						})
					}
					instance.visorLiga(arr)
				}
			}
		})
	},
	getDivisiones (instance) {
		function setDivisiones (info) {
			let sub = instance.subscribe('simplePublish', 'Divisiones', { idLiga: info.idLiga })
		}
		Meteor.defer(() => {
			instance.autorun(computation => {
				if (instance.content1()) {
					const view = findParentContext('Template.cardDetallePerfil', document.querySelector('.torneo-title-card'))
					if (view.info()) {
						setDivisiones(view.info())
					}
				}
			})
		})
	},
	editTorneo (e, instance) {
		e.preventDefault()
		const modal = findOwnContext(document.querySelector('.js-modal-edit-torneo')),
			context = findOwnContext(e.target)
		modal.doc(context.info())
		modal.editAutoForm(true)
		Meteor.defer(() => {
			modal.modalReady(true)
			$('.js-modal-edit-torneo').openModal()
		})
	},
	onhoverEquipoCard (e, instance) {
		e.preventDefault();
		let equipoId = instance.dataContext()._id;
		Meteor.call("updateEquipoTorneo", FlowRouter.getParam("id"), equipoId, (callError,callResult) => {
			if (callError) {
				Materialize.toast(callError.reason || callError.error, 2500, 'red')
			}
			if (callResult) {
				FlowRouter.current().route.options.updateModals()
				Materialize.toast('Registro eliminado exitosamente', 2500, 'green')
				$('.js-modal-eliminar-equipo-confirm').closeModal()
			}
		});
	},
	eliminarPartido (e, instance) {
		e.preventDefault();
		const _id = instance.dataContext()._id
		Meteor.call('eliminarPartido', _id, (callError, callResult) => {
			if (callError) {
				console.log(callError)
				Materialize.toast(callError.reason || callError.error, 2500, 'red')
			}
			if (callResult) {
				Materialize.toast('Registro eliminado exitosamente', 2500, 'green')
				$('.js-modal-eliminar-partido-confirm').closeModal()
			}
		})
	},
	detallePartido (e, instance) {
		e.preventDefault();
		const pId = instance.data.self._id;
		FlowRouter.go("partidoTorneo", { id: FlowRouter.getParam('id'), pId });
	},
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					events: [
						{
							name		: "click .js-edit-torneo",
							function	: "editTorneo",
						},
					],
					subscribes: [
						{
							name		: "subTorneos",
							collection	: "Torneos",
							query		: { _id: routeParams.id }
						},
						{
							name		: "subJuegosEspeciales",
							collection	: "JuegosEspeciales"
						}
					],
					titleOptions: {
						template	: "cardDetallePerfil",
						id			: routeParams.id,
						collection	: "Torneos",
						cardOptions	: {
							title		: "nombre",
							subtitle	: "_id",
							icon		: true,
							options		: {
								titleFontSize	: '40px',
								titleFont		: "'Roboto Condensed', sans-serif",
								titleFontWeight	: "regular",
								titleColor		: '#400000',
								circleColor		: "#1E3447",
								iconType		: true,
								iconName		: 'mode_edit',
								iconHeight		: '24px',
								iconColor		: '#FFF',
								eventClass		: 'js-edit-torneo',
								containerClass	: '.torneo-title-card',
							}
						},
					},
					functions: ['getDivisiones'],
					content: {
						tabs: [
							{
								selector	: "js-equipos-torneo",
								tabId		: "equipos-torneo",
								title		: "Equipos",
								whenReady	: "content1",
								contentType	: "cards",
								collection	: "Users",
								createQuery	: {
									client: "cardsClientQuery"
									// client: [
									// 	{
									// 		path: ['_id', '$in'],
									// 		query: {
									// 			collection	: "Torneos",
									// 			path		: ['equipos'],
									// 		}
									// 	},
									// ],
								},
								serverQuery	: {
									/*roles		: {
										$in: ['equipo'],
									},*/
								},
								serverProjection	: {},
								query				: {
									/*roles		: {
										$in: ['equipo'],
									},*/
								},
								projection		: {},
								searchFields	: [
									"profile.name",
								],
								joins			: [
									{
										from			: "Divisiones",
										localField		: "idDivision",
										foreignField	: "_id",
										as				: "division",
										unwind			: true,
									},
								],
								events: [
									{
										name		: "click .onhover-equipo-card",
										modal		: "js-modal-eliminar-equipo-confirm",
									}
								],
								contentOptions: {
									cardEventClass		: "js-go-equipo-detalle",
									circleColor			: "#962D31",
									iconType			: true,
									iconName			: 'star',
									iconHeight			: '28px',
									iconColor			: '#FFF',
									titleFontSize		: '15px',
									titleFont			: "'Open Sans', sans-serif",
									titleFontWeight		: 'lighter',
									titleColor			: '#1E3447',
									onHover				: true,
									onHoverCircleColor	: '#FA5C4A',
									onHoverIcontype		: true,
									onHoverIconName		: 'clear',
									onHoverIconHeight	: '25px',
									onHoverIconColor	: '#ffffff',
									onHoverEventClass	: 'onhover-equipo-card',
									onHoverCustomEvent	: true,
									containerClass		: '.card-list-klass-2',
									cardTitle			: "profile.name",
									cardSubTitle		: "division.nombre",
									cardId				: "_id",
									cardSearch			: "js-card-equipo-search",
									cardAdd				: "js-card-equipo-add",
									modalAdd			: "js-modal-equipo",
									routeName			: "detalleEquipo",
									routeParams			: {
										eId: '_id',
										dId: 'division._id',
										id: 'division.idLiga',
									}
								},
								modalOptions: [
									{
										selector			: "js-modal-equipo",
										columnType			: "single",
										titulo				: "Agregar Equipo a Torneo",
										cancelarSelector	: "js-modal-equipo-cancelar",
										aceptarSelector		: "js-modal-equipo-aceptar",
										openOptions			: ``,
										closeOptions		: `({
											complete () {
												FlowRouter.current().route.options.updateModals()
											},
										})`,
										autoForm			: {
											schema				: "EquiposEnTorneo",
											id					: "autoFormEquipoEnTorneo",
											collection			: "Torneos",
											method				: "autoFormEquipoTorneo",
											omitFields			: "",
											reset				: true,
											submitClass			: "js-nuevo-equipo-submit",
											fields				: [
												{
													name: "equipos",
													options: "equiposDivision",
												},
											],
										},
										renderFunctions: [
											"getEquipos",
										],
									},
									{
										selector			: "js-modal-edit-torneo",
										columnType			: "single",
										titulo				: "Editar Torneo",
										editTitulo			: "Editar Torneo",
										cancelarSelector	: "js-modal-torneo-cancelar",
										aceptarSelector		: "js-modal-torneo-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "TorneosEnLiga",
											schemaUpdate		: "TorneosEnLiga",
											id					: "autoFormUpdateTorneo",
											collection			: "Torneos",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: true,
											submitClass			: "js-edit-torneo-submit",
											fields				: [
												"nombre",
												"idDivision",
												"vigente",
											],
										},
									},
								],
							},
							{
								selector	: "js-partido-torneo",
								tabId		: "partido-torneo",
								title		: "Partidos",
								//whenReady	: "content1",
								contentType	: "table",
								contentOptions: {
									table			: "Partidos",
									id				: "partidosTable",
									selector		: {
										idTorneo		: routeParams.id
									},
									tabularOptions	: {
										addBtn: "js-tabular-add-partido",
										events: [
											{
												selector	: "js-eliminar-torneo-partidos",
												modal		: "js-modal-eliminar-partido-confirm",
											},
											{
												selector	: "js-detalle-partido",
												name		: "detallePartido",
											}
										],
									},
								},
								modalOptions: [
									{
										selector			: "js-modal-partido",
										columnType			: "double",
										titulo				: "Agregar Partido a Torneo",
										cancelarSelector	: "js-modal-partido-cancelar",
										aceptarSelector		: "js-modal-partido-aceptar",
										openOptions			: "",
										closeOptions		: `({
											complete () {
												FlowRouter.current().route.options.updateModals()
											},
										})`,
										autoForm			: {
											schema				: "Partido",
											id					: "autoFormPartido",
											collection			: "Partidos",
											method				: "autoFormInsert",
											omitFields			: "",
											reset				: true,
											submitClass			: "js-nuevo-partido-torneo-submit",
											fields				: [
												"idJuegoEspecial",
												"jornada",
												{
													name: "idEquipoHome",
													options: "equiposDivision",
												},
												{
													name: "idEquipoAway",
													options: "equiposDivision",
												},
												"fechaPartido",
												{
													name: "idVisor",
													options: "visorLiga",
												},
												"arbitro",
												"lugar"
											],
										},
										renderFunctions: [
											"getEquiposPartido",
											"getVisores",
										],
									},
									{
										selector			: "js-modal-eliminar-partido-confirm",
										columnType			: "single",
										titulo				: "Eliminar Partido",
										textContent			: [
											"Estas a punto de Eliminar el Partido.",
											"¿Estás seguro?",
										],
										cancelarSelector	: "js-modal-bloquear-cancelar",
										aceptarSelector		: "js-modal-bloquear-aceptar",
										aceptarEvent		: "eliminarPartido",
										openOptions			: "",
										closeOptions		: "",
									},
									{
										selector			: "js-modal-eliminar-equipo-confirm",
										columnType			: "single",
										titulo				: "Eliminar Equipo",
										textContent			: [
											"Estas a punto de Eliminar el Equipo.",
											"¿Estás seguro?",
										],
										cancelarSelector	: "js-modal-borrar-equipo-cancelar",
										aceptarSelector		: "js-modal-borrar-equipo-aceptar",
										aceptarEvent		: "eliminarEquipo",
										openOptions			: "",
										closeOptions		: "",
										events 				: [
											{
												name		: "click .js-modal-borrar-equipo-aceptar",
												function	: "onhoverEquipoCard",
											}
										]
									},
								],
							},
						],
					},
				},
			},
		})
		DocHead.setTitle('DAM')
	},
	subscriptions (routeParams, routeQuery) {},
	triggersExit: [
		(context, redirect) => {
			BlazeLayout.reset()
		}
	]
})
