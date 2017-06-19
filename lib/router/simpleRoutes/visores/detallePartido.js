import { privateRoutes, blockUnblockField } from "../../router"
import { Collections } from "/lib/collections/schema"

privateRoutes.route("/visores/:id/partidos/:pId", {
	name: "detallePartido",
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
					events	: [
						{
							name		: "click .js-edit-visor",
							function	: "editVisor",
						},
					],
					subscribes	: [
						{
							name		: "subUsers",
							collection	: "Users",
							query		: {
								_id: routeParams.id,
								roles: {
									$in: ['visor'],
								}
							},
							joins		: [
								{
									from			: "Ligas",
									localField		: "idLiga",
									foreignField	: "_id",
									as				: "liga",
									unwind			: true,
								},
								{
									from			: "Eventos",
									localField		: "liga.idDeporte",
									foreignField	: "idDeporte",
									as				: "eventos",
									unwind			: false,
								},
							],
						},
						{
							name		: "subPartidos",
							collection	: "Partidos",
							query		: { _id: FlowRouter.getParam('pId') },
							joins		: [
								{
									from			: "users",
									localField		: "idEquipoHome",
									foreignField	: "_id",
									as				: "equipoLocal",
									unwind			: true,
								},
								{
									from			: "users",
									localField		: "idEquipoAway",
									foreignField	: "_id",
									as				: "equipoVisitante",
									unwind			: true,
								},
							],
						},
					],
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Partido",
						// template	: "cardDetalleUsuario",
						// id			: routeParams.id,
						// collection	: "Users",
						// cardOptions	: {
						// 	title		: "profile.name",
						// 	subtitle	: "emails.0.address",
						// 	id			: "_id",
						// 	action		: true,
						// 	options		: {
						// 		titleFontSize		: "18px",
						// 		titleFont			: "'Roboto Condensed', sans-serif",
						// 		titleFontWeight		: "600",
						// 		titleColor			: "#1E3447",
						// 		subTitleColor		: "#1E3447",
						// 		subTitleFontSize	: "14px",
						// 		subTitleFontWeight	: "normal",
						// 		subTitleFont		: "'Open Sans', sans-serif",
						// 		idFontSize			: "16px",
						// 		idFont				: "'Open Sans', sans-serif",
						// 		idFontWeight		: "normal",
						// 		idColor				: "#1E3447",
						// 		profileIconType		: true,
						// 		profileIconName		: "account_circle",
						// 		profileIconHeight	: "67px",
						// 		profileIconColor	: "#962D31",
						// 		circleColor			: "#1E3447",
						// 		iconType			: true,
						// 		iconName			: "mode_edit",
						// 		iconHeight			: "24px",
						// 		iconColor			: "#FFF",
						// 		eventClass			: "js-edit-visor",
						// 		containerClass		: ".visor-title-card",
						// 	},
						// },
					},
					content: {
						tabs: [
							{
								selector	: "js-eventos-partido",
								tabId		: "eventos-partido",
								title		: "Eventos",
								contentType	: "table",
								contentOptions: {
									table			: "EventosPartido",
									id				: "eventosPartido",
									selector		: {
										// idPartido: FlowRouter.getParam('pId'),
									},
									tabularOptions	: {
										addBtn	: "js-agregar-evento-partido",
										events	: [
											{
												selector	: "js-editar-evento",
												modal		: "js-modal-edit-evento",
												edit		: true,
											},
											{
												selector	: "js-borrar-evento",
												name		: "borrarEvento",
											},
										],
									},
								},
								modalOptions: {
									selector			: "js-modal-edit-evento",
									columnType			: "single",
									titulo				: "Agregar Evento al Partido",
									editTitulo			: "Editar Evento del Partido",
									cancelarSelector	: "js-modal-evento-cancelar",
									aceptarSelector		: "js-modal-evento-aceptar",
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
										omitFieldsUpdate	: [],
										reset				: false,
										submitClass			: "js-evento-partido-submit",
										fields				: [
											"idEvento",
											"idEquipo",
											"tiempo",
											"redaccionSecundaria",
										],
									},
								},
							},
							{
								selector	: "js-resumen-partido",
								tabId		: "resumen-partido",
								title		: "Resumen",
								contentType	: "custom",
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
