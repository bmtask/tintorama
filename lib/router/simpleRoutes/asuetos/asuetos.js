import { privateRoutes } from "../../router"

privateRoutes.route("/asuetos", {
	name: "asuetos",
	sideNavTitle: "Asuetos",
	iconType: false,
	icon: "calendar",
	eventClass: "asuetos",
	triggersEnter: [
		(context, redirect, stop) => {}
	],
	closeDeleteModalAsueto: function (e, instance) {
		e.preventDefault()
		$('.js-modal-eliminar-asueto').closeModal();
	},
	eliminarAsueto: function (e, instance) {
		e.preventDefault()
		const id = {_id:instance.dataContext()._id}
		Meteor.call("eliminarAsueto", id, function (e, r) {
			if (e) {
				Materialize.toast(e.reason, 3000, 'red')
			} else {
				Materialize.toast('La fecha se ha eliminado exitosamente.', 2000, 'green')
				$('.js-modal-eliminar-asueto').closeModal();
			}
		})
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
						template	: "simpleListTitle",
						title		: "Asuetos",
					},
					content: {
						contentType		: "table",
						contentOptions	: {
							table			: "Asuetos",
							id				: "tabularAsuetos",
							selector		: {},
							tabularOptions	: {
								addBtn: "js-tabular-add-asueto",
								events: [
									{
										selector	: "js-editar-asueto",
										modal		: "js-modal-add-asueto",
										edit		: true
									},
									{
										selector	: "js-eliminar-asueto-modal",
										modal		: "js-modal-eliminar-asueto",
									}
								],
								keyTable: "events[0]",
							},
						},
						modalOptions	: [
							{
								selector            : "js-modal-eliminar-asueto",
								columnType          : "single",
								titulo              : "Eliminar Asueto",
								textContent         : "¿Realmente deseas eliminar este asueto?",
								cancelarSelector    : "js-modal-tabular-cancelar",
								cancelarEvent       : "closeDeleteModalAsueto",
								aceptarSelector     : "js-modal-tabular-aceptar",
								aceptarEvent        : "eliminarAsueto",
								openOptions         : "",
								closeOptions        : "",
							},
							{
								selector			: "js-modal-add-asueto",
								columnType			: "single",
								titulo				: "Agregar Nuevo Asueto",
								editTitulo			: "Editar Asueto",
								cancelarSelector	: "js-add-asueto-cancelar",
								aceptarSelector		: "js-add-asueto-aceptar",
								openOptions			: "",
								closeOptions		: "",
								autoForm			: {
									schema				: "Asueto",
									schemaUpdate		: "Asueto",
									id					: "autoFormAsueto",
									collection			: "Asuetos",
									method				: "autoFormInsert",
									methodUpdate		: "autoFormUpdate",
									omitFields			: "",
									omitFieldsUpdate	: [],
									reset				: true,
									focus				: true,
									submitClass			: "js-nuevo-asueto-submit",
									fields				: [
										"fecha",
										"razon",
									],
								},
							},
						],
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
