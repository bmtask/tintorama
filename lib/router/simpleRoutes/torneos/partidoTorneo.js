import { privateRoutes, blockUnblockField } from "../../router"
import { Collections } from "/lib/collections/schema"

privateRoutes.route("/torneos/:id/partido/:pId", {
	name: "partidoTorneo",
	sideName: "torneos",
	getEventosDeporte (instance) {
		instance.torneo = new ReactiveField(Collections.Torneos.findOne())
		instance.eventosDeporte = new ReactiveField([])
		instance.autorun(computation => {
			if (instance.torneo()) {
				let torneo = instance.torneo(),
					eventos = torneo.eventos,
					eventosOptions = [
						{
							label: "Escoger Evento",
							value: "",
							disabled: true
						},
					]
					eventos.map((e) => {
						eventosOptions.push({
							label:e.displayName,
							value:e._id
						})
					})
					instance.eventosDeporte(eventosOptions)
			}
		})
	},
	getEquiposPartido (instance) {
		instance.partido = new ReactiveField(Collections.Partidos.findOne({ _id: FlowRouter.getParam('pId') }))
		instance.equipos = new ReactiveField(null)
		instance.equiposPartido = new ReactiveField([])
		instance.autorun(computation => {
			if (instance.partido()) {
				instance.equipos(Collections.Users.find({
					_id: {
						$in: [
							instance.partido().idEquipoHome,
							instance.partido().idEquipoAway,
						]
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
					instance.equiposPartido(arr)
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
	editPartido(e, instance) {
		e.preventDefault()
		const modal = findOwnContext(document.querySelector('.js-modal-editar-partido')),
			context = findOwnContext(e.target)
		modal.doc(context.partido.get())
		modal.editAutoForm(true)
		Meteor.defer(() => {
			modal.modalReady(true)
			$('.js-modal-editar-partido').openModal()
		})
	},
	onhoverEquipoCard(e,instance){
		e.preventDefault();
		let equipoId = instance.data.id;
		Meteor.call("updateEquipoTorneo",FlowRouter.getParam("pId"),equipoId);
	},
	editarEventoPartido(e,instance){
		e.preventDefault();
		const modal = findOwnContext(document.querySelector('.js-modal-eventos')),
			context = findOwnContext(e.target)
		modal.doc(context.data.self)
		modal.editAutoForm(true)
		Meteor.defer(() => {
			modal.modalReady(true)
			$('.js-modal-eventos').openModal()
		})
	},
	editPartidoResumen(e,instance){
		e.preventDefault();
		const modal = findOwnContext(document.querySelector('.js-modal-resumen')),
			context = findOwnContext(e.target)
		modal.doc(context.info())
		modal.editAutoForm(true)
		Meteor.defer(() => {
			modal.modalReady(true)
			$('.js-modal-resumen').openModal()
		})
	},
	eliminarEventoPartido(e,instance){
		e.preventDefault();
		let eventoPartidoId = instance.dataContext()._id;
		Meteor.defer(() => {
			$('.js-modal-eliminar-evento-partido-confirm').closeModal()
		})
		Meteor.call("eliminarEventoPartido",FlowRouter.getParam("pId"),eventoPartidoId,(callError, callResult) => {
			if (callError) {
				console.log(callError)
				Materialize.toast(callError.reason || callError.error, 2500, 'red')
			}
			if (callResult) {
				Materialize.toast('Se elimino con exito', 2500, 'green')
			}
		});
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
							name		: "click .js-edit-partido",
							function	: "editPartido",
						},
					],
					subscribes: [
						{
							name		: "subUsers",
							collection	: "Users"
						},
						{
							name		: "subTorneo",
							collection	: "Torneos",
							query		: { _id: routeParams.id },
							joins		: [
								{
									from		:'Ligas',
									localField	:'idLiga',
									foreignField:'_id',
									as			:'liga',
									unwind		:true
								},
								{
									from		:'Eventos',
									localField	:'liga.idDeporte',
									foreignField:'idDeporte',
									as			:'eventos',
									unwind		:false
								}
							]
						}
					],
					titleOptions: {
						template	: "cardDetallePartido",
						idPartido	: routeParams.pId,
					},
					content: {
						tabs: [
							{
								selector	: "js-eventos-partido",
								tabId		: "eventos-partido",
								title		: "Eventos",
								//whenReady	: "content1",
								contentType	: "table",
								contentOptions: {
									table			: "EventosPartido",
									id				: "EventosPartido",
									selector		: {
										idPartido	: routeParams.pId
									},
									tabularOptions	: {
										addBtn: "js-tabular-add-evento-partido",
										events: [
											{
												selector	: "js-evento-partido-eliminar",
												modal		: "js-modal-eliminar-evento-partido-confirm",
											},
											{
												selector	: "js-evento-partido-edit",
												name		: "editarEventoPartido",
											}
										],
									},
								},
								modalOptions: [
									{
										selector			: "js-modal-eventos",
										columnType			: "double",
										titulo				: "Agregar Evento al Partido",
										editTitulo          : "Editar Evento del partido",
										cancelarSelector	: "js-modal-evento-partido-cancelar",
										aceptarSelector		: "js-modal-evento-partido-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "EventosPartido",
											schemaUpdate		: "EventosPartido",
											id					: "autoFormEventosPartido",
											collection			: "EventosPartido",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											reset				: true,
											submitClass			: "js-nuevo-partido-torneo-submit",
											fields				: [
												{
													name:"idEvento",
													options:"eventosDeporte"
												},
												{
													name: "idEquipo",
													options: "equiposPartido"
												},
												"tiempo",
												"redaccionSecundaria",
											],
										},
										renderFunctions: [
											"getEquiposPartido",
											"getEventosDeporte"
										],
									},
									{
										selector			: "js-modal-editar-partido",
										columnType			: "double",
										titulo				: "Agregar Partido a Torneo",
										editTitulo          : "Editar Partido del Torneo",
										cancelarSelector	: "js-modal-editar-partido-cancelar",
										aceptarSelector		: "js-modal-editar-partido-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "Partido",
											schemaUpdate		: "Partido",
											id					: "autoFormPartido",
											collection			: "Partidos",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											reset				: true,
											submitClass			: "js-nuevo-partido-torneo-submit",
											fields				: [
												"idJuegoEspecial",
												"jornada",
												{
													name: "idEquipoHome",
													options: "equiposPartido",
												},
												{
													name: "idEquipoAway",
													options: "equiposPartido",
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
										selector			: "js-modal-eliminar-evento-partido-confirm",
										columnType			: "single",
										titulo				: "Eliminar Evento del Partido",
										textContent			: [
											"Estas a punto de Eliminar el Evento del Partido.",
											"¿Estás seguro?",
										],
										cancelarSelector	: "js-modal-bloquear-cancelar",
										aceptarSelector		: "js-modal-bloquear-aceptar",
										aceptarEvent		: "eliminarEventoPartido",
										openOptions			: "",
										closeOptions		: "",
									},
								],
							},
							{
								selector	: "js-partido-resumen",
								tabId		: "partido-resumen",
								title		: "Resumen",
								//whenReady	: "content1",
								contentType	: "custom",
								contentTemplate: "cardDetalleTexto",
								contentOptions:{
									id			: routeParams.pId,
									collection	: "Partidos",
									cardOptions	: {
										title		: "resumen",
										icon		: true,
										options		: {
											titleFontSize	: '12px',
											titleFont		: "'Roboto Condensed', sans-serif",
											titleFontWeight	: "regular",
											titleColor		: '#000',
											circleColor		: "#1E3447",
											iconType		: true,
											iconName		: 'mode_edit',
											iconHeight		: '24px',
											iconColor		: '#FFF',
											eventClass		: 'js-edit-partido-resumen',
											containerClass	: '.torneo-partido-resumen-title-card',
										}
									},
								},
								events              :[
									{
										name		: "click .js-edit-partido-resumen",
										function	: "editPartidoResumen",
									}
								],
								modalOptions: [
									{
										selector			: "js-modal-resumen",
										columnType			: "double",
										titulo				: "Agregar Resumen a Partido",
										editTitulo          : "Editar de Partido",
										cancelarSelector	: "js-modal-partido-cancelar",
										aceptarSelector		: "js-modal-partido-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "PartidoResumen",
											schemaUpdate        : "PartidoResumen",
											id					: "autoFormPartidoResumen",
											collection			: "Partidos",
											method				: "autoFormInsert",
											methodUpdate        : "autoFormUpdate",
											omitFields			: "",
											reset				: true,
											submitClass			: "js-nuevo-partido-torneo-submit",
											fields				: [
												"resumen",
											],
										},
									}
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
