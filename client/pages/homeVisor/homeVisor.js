import {
	Collections
} from "/lib/collections/schema"

Template.homeVisor.onCreated(function() {
	const instance = this
	instance.proximos = new ReactiveField(true);
	instance.selectedTab = new ReactiveField("partidosVisor");
	instance.tabInfo = new ReactiveField([{
			tabName: "PARTIDOS",
			tabId: "js-tab-partidos",
			selector: "js-tab-partidos",
			//True:Material - False:FontAwesome
			// iconType: true,
			// icon: "",
		},
		{
			tabName: "HISTORIAL",
			tabId: "js-tab-historial",
			selector: "js-tab-historial",
			// iconType: false,
			// icon: "",
		},
	])

	instance.partidos = new ReactiveField();
	instance.autorun(() => {
		let ligaId = Meteor.user() && Meteor.user().idLiga || null,
			ligaSub = instance.subscribe('simplePublish', 'Ligas', {
				_id: ligaId
			}),
			divisionesSub = instance.subscribe('simplePublish', 'Divisiones', {
				idLiga: ligaId
			});
		if (ligaSub.ready() && divisionesSub.ready()) {
			let divisiones = Collections.Divisiones.find().fetch(),
				divisionesId = divisiones.map(function(x) {
					return x._id
				}),
				equiposSub = instance.subscribe('simplePublish', 'Users', {
					roles: ['equipo'],
					idDivision: {
						$in: divisionesId
					}
				}),
				visorId = Meteor.user() && Meteor.user()._id,
				partidosSub = instance.subscribe('simplePublish', 'Partidos', {
					idVisor: visorId
				}),
				liga = Collections.Ligas.findOne(),
				deporteId = liga && liga.idDeporte || null,
				eventosSub = instance.subscribe('simplePublish', 'Eventos', {
					idDeporte: deporteId
				});
			if (equiposSub.ready() && partidosSub.ready() && eventosSub.ready()) {
				let partidos = Collections.Partidos.find().fetch(),
					partidosId = partidos.map(function(x) {
						return x._id
					}),
					eventosPartidoSub = instance.subscribe('simplePublish', 'EventosPartido', {
						idPartido: {
							$in: partidosId
						}
					});
				if (instance.proximos()) {
					instance.partidos(Collections.Partidos.find({
						$or: [{
							estado: 0
						}, {
							estado: 1
						}]
					}).fetch());
				} else {
					instance.partidos(Collections.Partidos.find({
						estado: 2
					}).fetch());
				}
			}
		}
	})
})

Template.homeVisor.events({
	'click .js-tab-partidos' (e, instance) {
		e.preventDefault()
		instance.proximos(true)
	},
	'click .js-tab-historial' (e, instance) {
		e.preventDefault()
		instance.proximos(false)
	},
	'click .js-goto-partido' (e, instance) {
		if (instance.proximos()) {
			FlowRouter.go('partidoEnCurso', {
				idPartido: this.idPartido
			});
		} else {
			FlowRouter.go('partidoEnCurso', {
				idPartido: this.idPartido
			});
		}
	},
})
