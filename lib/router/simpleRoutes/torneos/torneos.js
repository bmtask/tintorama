import { privateRoutes, blockUnblockField } from "../../router"
import { Collections } from "/lib/collections/schema"

privateRoutes.route("/torneos", {
	name: "torneos",
	sideNavTitle: "Torneos",
	iconType: false,
	icon: "trophy",
	eventClass: "torneos",
	bloquearTorneo (e, instance) {
		blockUnblockField(e, instance, "Torneos")
	},
	desbloquearTorneo (e, instance) {
		blockUnblockField(e, instance, "Torneos")
	},
	setDivsion (e, instance) {
		const modal = findParentContext('Template.proyectoModal', e.currentTarget),
			val = e.currentTarget.value,
			sel = modal.find('select.js-division-torneo')
		if (val !== '') {
			if (instance.subDivisiones && instance.subDivisiones.ready()) {
				instance.subDivisiones.stop()
				Meteor.defer(() => {
					$(sel).materialSelect({
						label: true,
						labelPosition: "top",
					})
				})
			}
			instance.subDivisiones = modal.subscribe('simplePublish', 'Divisiones', { idLiga: val })
			instance.autorun(computation => {
				if (instance.subDivisiones.ready()) {
					Meteor.defer(() => {
						$(sel).materialSelect({
							label: true,
							labelPosition: "top",
						})
					})
				}
			})
		}
	},
	detalleTorneo (e, instance) {
		FlowRouter.go('detalleTorneo', { id: this.self._id })
	},
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	action (routeParams, routeQuery) {
		let fields = [
				"idLiga",
				"nombre",
				"idDivision",
				"vigente",
			],
			schema = "Torneos",
			subscribes = [
				{
					name		: "subLigas",
					collection	: "Ligas",
				},
			],
			events = [
				{
					name		: "change select.js-liga-torneo",
					function	: "setDivsion",
				},
			]
		if (isRole('liga')) {
			fields.splice(0, 1)
			events.splice(0, 1)
			schema = "TorneosEnLiga"
			subscribes[0] = {
				name 		: "subDivisiones",
				collection	: "Divisiones",
				query		: { idLiga: Meteor.user().idLiga },
			}
		}
		BlazeLayout.render('homeLayout', {
			nav			: 'homeUser',
			content		: 'simpleListLayout',
			sideNav 	: 'homeUserSideNav',
			contentData	: {
				options: {
					titleOptions: {
						template	: "simpleListTitle",
						title		: "Torneos",
					},
					events,
					content: {
						contentType	: "table",
						contentOptions: {
							table			: "Torneos",
							id				: "torneosTable",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-torneo",
								events: [
									{
										selector	: "js-bloquear-torneo",
										modal		: "js-modal-bloquear-confirm",
									},
									{
										selector	: "js-desbloquear-torneo",
										modal		: "js-modal-desbloquear-confirm",
									},
									{
										selector	: "js-detalle-torneo",
										name		: "detalleTorneo",
									}
								],
							},
						},
						subscribes,
						modalOptions: [
							{
								selector			: "js-modal-add-torneo",
								columnType			: "single",
								titulo				: "Agregar Nuevo Torneo",
								cancelarSelector	: "js-add-torneo-cancelar",
								aceptarSelector		: "js-add-torneo-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema,
									id					: "autoFormTorneo",
									collection			: "Torneos",
									method				: "autoFormInsert",
									omitFields			: "",
									reset				: true,
									submitClass			: "js-nuevo-torneo-submit",
									fields,
								},
							},
							{
								selector			: "js-modal-bloquear-confirm",
								columnType			: "single",
								titulo				: "Bloquear Torneo",
								textContent			: [
									"Estas a punto de bloquear el torneo.",
									"¿Estás seguro?",
								],
								cancelarSelector	: "js-modal-bloquear-cancelar",
								aceptarSelector		: "js-modal-bloquear-aceptar",
								aceptarEvent		: "bloquearTorneo",
								openOptions			: "",
								closeOptions		: "",
							},
							{
								selector			: "js-modal-desbloquear-confirm",
								columnType			: "single",
								titulo				: "Desbloquear Torneo",
								textContent			: [
									"Estas a punto de desbloquear el torneo.",
									"¿Estás seguro?",
								],
								cancelarSelector	: "js-modal-desbloquear-cancelar",
								aceptarSelector		: "js-modal-desbloquear-aceptar",
								aceptarEvent		: "desbloquearTorneo",
								openOptions			: "",
								closeOptions		: "",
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
