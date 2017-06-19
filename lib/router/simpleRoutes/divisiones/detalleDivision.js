import { privateRoutes } from "../../router"
import { Collections } from "/lib/collections/schema"

privateRoutes.route("/ligas/:id/divisiones/:dId", {
	name: "detalleDivision",
	sideName: ['ligas', 'divisiones'],
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	editDivision (e, instance) {
		e.preventDefault()
		const modal = findOwnContext(document.querySelector('.js-modal-edit-division')),
			context = findOwnContext(e.target)
		modal.doc(context.info())
		modal.editAutoForm(true)
		Meteor.defer(() => {
			modal.modalReady(true)
			$('.js-modal-edit-division').openModal()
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
							name		: "click .js-edit-division",
							function	: "editDivision",
						},
					],
					titleOptions: {
						template	: "cardDetallePerfil",
						id			: routeParams.dId,
						collection	: "Divisiones",
						cardOptions	: {
							title	: "nombre",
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
								eventClass		: 'js-edit-division',
								containerClass	: '.division-title-card',
							}
						},
					},
					content: {
						tabs: [
							{
								selector	: "js-equipos-division",
								tabId		: "equipos-division",
								title		: "Equipos",
								contentType	: "cards",
								collection	: "Users",
								serverQuery	: {
									idDivision	: routeParams.dId,
									roles		: {
										$in: ['equipo'],
									},
								},
								serverProjection	: {},
								query				: {
									idDivision	: routeParams.dId,
									roles		: {
										$in: ['equipo'],
									},
								},
								projection		: {},
								searchFields	: [
									"profile.name",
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
									onHover				: false,
									containerClass		: '.card-list-klass-2',
									cardTitle			: "profile.name",
									cardId				: "_id",
									cardSearch			: "js-card-equipo-search",
									cardAdd				: "js-card-equipo-add",
									routeName			: "detalleEquipo",
									routeParams			: {
										id: "SELF",
										dId: "SELF",
										eId: "_id",
									}
								},
								modalOptions: [
									{
										selector			: "js-modal-equipo",
										columnType			: "double",
										titulo				: "Agregar Equipo",
										editTitulo			: "Editar Equipo",
										cancelarSelector	: "js-modal-equipo-cancelar",
										aceptarSelector		: "js-modal-equipo-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "UserEquipo",
											schemaUpdate		: "UserEquipoUpdate",
											id					: "autoFormInsertEquipo",
											collection			: "Users",
											method				: "createUserEquipo",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: false,
											submitClass			: "js-nuevo-equipo-submit",
											fields				: [
												"profile.name",
												"email",
												"password",
												"imagen",
											],
											updateFields		: [
												"profile.name",
												"emails.0.address",
												"imagen",
											],
										},
									},
									{
										selector			: "js-modal-edit-division",
										columnType			: "single",
										titulo				: "Editar División",
										editTitulo			: "Editar División",
										cancelarSelector	: "js-modal-division-cancelar",
										aceptarSelector		: "js-modal-division-aceptar",
										openOptions			: "",
										closeOptions		: "",
										autoForm			: {
											schema				: "Division",
											schemaUpdate		: "Division",
											id					: "autoFormInsertDivision",
											collection			: "Divisiones",
											method				: "autoFormInsert",
											methodUpdate		: "autoFormUpdate",
											omitFields			: "",
											omitFieldsUpdate	: [],
											reset				: false,
											submitClass			: "js-edit-division-submit",
											fields				: [
												"nombre",
												"imagen",
											],
										},
									},
								],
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
