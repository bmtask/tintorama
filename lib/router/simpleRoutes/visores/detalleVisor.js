import { privateRoutes, blockUnblockField } from "../../router"

privateRoutes.route("/visores/:id", {
	name: "detalleVisor",
	sideName: "visores",
	detallePartido (e, instance) {
		e.preventDefault()
		FlowRouter.go('partidoTorneo', { id: this.self.idTorneo, pId: this.self._id })
	},
	editVisor (e, instance) {
		e.preventDefault()
		const modal = findOwnContext(document.querySelector('.js-modal-edit-visor')),
			context = findOwnContext(e.target)
		modal.doc(context.info())
		modal.editAutoForm(true)
		Meteor.defer(() => {
			modal.modalReady(true)
			$('.js-modal-edit-visor').openModal(eval(modal.data.options.openOptions))
		})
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
							name		: "click .js-edit-visor",
							function	: "editVisor",
						},
					],
					titleOptions: {
						template	: "cardDetalleUsuario",
						id			: routeParams.id,
						collection	: "Users",
						cardOptions	: {
							title		: "profile.name",
							subtitle	: "emails.0.address",
							id			: "_id",
							action		: true,
							options		: {
								titleFontSize		: "18px",
								titleFont			: "'Roboto Condensed', sans-serif",
								titleFontWeight		: "600",
								titleColor			: "#1E3447",
								subTitleColor		: "#1E3447",
								subTitleFontSize	: "14px",
								subTitleFontWeight	: "normal",
								subTitleFont		: "'Open Sans', sans-serif",
								idFontSize			: "16px",
								idFont				: "'Open Sans', sans-serif",
								idFontWeight		: "normal",
								idColor				: "#1E3447",
								profileIconType		: true,
								profileIconName		: "account_circle",
								profileIconHeight	: "67px",
								profileIconColor	: "#962D31",
								circleColor			: "#1E3447",
								iconType			: true,
								iconName			: "mode_edit",
								iconHeight			: "24px",
								iconColor			: "#FFF",
								eventClass			: "js-edit-visor",
								containerClass		: ".visor-title-card",
							},
						},
					},
					content: {
						tabs: [
							{
								selector	: "js-partidos-visor",
								tabId		: "partidos-visor",
								title		: "Partidos",
								contentType	: "table",
								contentOptions: {
									table			: "PartidosVisor",
									id				: "partidosVisorTable",
									selector		: {},
									tabularOptions	: {
										events	: [
											{
												selector	: "js-detalle-partido",
												name		: "detallePartido",
											}
										],
									},
								},
								modalOptions: {
									selector			: "js-modal-edit-visor",
									columnType			: "single",
									titulo				: "Editar Visor",
									editTitulo			: "Editar Visor",
									cancelarSelector	: "js-modal-visor-cancelar",
									aceptarSelector		: "js-modal-visor-aceptar",
									openOptions			: "",
									closeOptions		: "",
									autoForm			: {
										schema				: "UserUpdate",
										schemaUpdate		: "UserUpdate",
										id					: "autoFormInsertVisor",
										collection			: "Users",
										method				: "autoFormInsert",
										methodUpdate		: "autoFormUpdate",
										omitFields			: "",
										omitFieldsUpdate	: [],
										reset				: false,
										submitClass			: "js-edit-visor-submit",
										fields				: [
											"profile.name",
											"emails.0.address",
										],
									},
								},
							}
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
