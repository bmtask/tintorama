import { privateRoutes } from "../../router"
import { Collections } from "/lib/collections/schema"

privateRoutes.route("/ligas/:id/divisiones/:dId/equipos/:eId", {
    name: "detalleEquipo",
	sideName: ['ligas', 'divisiones'],
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	detallePartido (e,instance) {
		e.preventDefault();
		const pId = instance.data.self._id,
			id = instance.data.self.idTorneo
		FlowRouter.go("partidoTorneo", { id , pId });
	},
	editEquipo (e, instance) {
		e.preventDefault()
		const modal = findOwnContext(document.querySelector('.js-modal-edit-equipo')),
			context = findOwnContext(e.target)
		modal.doc(context.info())
		modal.editAutoForm(true)
		Meteor.defer(() => {
			modal.modalReady(true)
			$('.js-modal-edit-equipo').openModal(eval(modal.data.options.openOptions))
		})
	},
    action (routeParams, routeQuery) {
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					events: [
						{
							name		: "click .js-edit-equipo",
							function	: "editEquipo",
						},
					],
					titleOptions: {
						template	: "cardDetallePerfil",
						id			: routeParams.eId,
						collection	: "Users",
						cardOptions	: {
							title	: "profile.name",
							image	: "imagen.secure_url",
							icon	: true,
							options	: {
								titleFontSize	: '40px',
								titleFont		: "'Roboto Condensed', sans-serif",
								titleFontWeight	: "regular",
								titleColor		: '#400000',
								circleColor		: "#1E3447",
								iconType		: true,
								iconName		: 'mode_edit',
								iconHeight		: '24px',
								iconColor		: '#FFF',
								eventClass		: 'js-edit-equipo',
								containerClass	: '.equipo-title-card',
							}
						},
					},
					content: {
						tabs: [
							{
								selector		: "js-partidos-equipo",
								tabId			: "partidos-equipo",
								title			: "Partidos",
								contentType		: "table",
								contentOptions	: {
									table		: "Partidos",
									id			: "PartidosEquipo",
									selector	: {
										$or: [
											{ idEquipoHome: FlowRouter.getParam('eId') },
											{ idEquipoAway: FlowRouter.getParam('eId') },
										],
									},
									tabularOptions: {
										events	: [
											{
												selector	: "js-detalle-partido",
												name		: "detallePartido",
											}
										],
									},
								},
								modalOptions: {
									selector			: "js-modal-edit-equipo",
									columnType			: "single",
									titulo				: "Editar Equipo",
									editTitulo			: "Editar Equipo",
									cancelarSelector	: "js-modal-equipo-cancelar",
									aceptarSelector		: "js-modal-equipo-aceptar",
									openOptions			: "",
									closeOptions		: "",
									autoForm			: {
										schema				: "UserEquipoUpdate",
										schemaUpdate		: "UserEquipoUpdate",
										id					: "autoFormInsertEquipo",
										collection			: "Users",
										method				: "autoFormInsert",
										methodUpdate		: "autoFormUpdate",
										omitFields			: "",
										omitFieldsUpdate	: [],
										reset				: false,
										submitClass			: "js-edit-equipo-submit",
										fields				: [
											"profile.name",
											"emails.0.address",
											"imagen",
										],
									},
								},
							},
						],
					},
				}
			}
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
