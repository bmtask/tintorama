import { Collections } from "/lib/collections/schema"

Template.divisionUser.onCreated(function () {
  const instance = this
  let queryParam = FlowRouter.getQueryParam('tab') || null
  instance.torneos=new ReactiveField();
  instance.proximos=new ReactiveField("selected");
  instance.resultados=new ReactiveField("non-selected");
  instance.btnpartidos=new ReactiveField(true);
  instance.selectedTab = new ReactiveField(!queryParam ? "partidosDivUser" : '')
  // if (queryParam) {
  //  switch (queryParam) {
  //   case 'js-tab-partidos':
  //   instance.selectedTab('partidosDivUser')
  //   break;
  //   case 'js-tab-noticias':
  //   instance.selectedTab('noticiasDivUser')
  //   break;
  //   case 'js-tab-deportes':
  //   instance.selectedTab('posicionesDivUser')
  //   break;
  //   default:
  //
  //  }
  // }
  // else {
  // 	instance.selectedTab("partidosDivUser")
  // }
  instance.tabInfo = new ReactiveField([
		{
			tabName: "PARTIDOS",
			tabId: "js-tab-partidos",
			selector: "js-tab-partidos",
			//True:Material - False:FontAwesome
			// iconType: true,
			// icon: "timer",
		},
		{
			tabName: "NOTICIAS",
			tabId: "js-tab-noticias",
      selector: "js-tab-noticias",
			// iconType: false,
			// icon: "newspaper-o",
		},
		{
			tabName: "POSICIONES",
			tabId: "js-tab-posiciones",
      selector: "js-tab-posiciones",
			// iconType: false,
			// icon: "futbol-o",
		},
	])
	instance.autorun(computation => {
		if (FlowRouter.getParam('idEquipo')) {
				let sub = instance.subscribe('simplePublish', 'Users' ,{_id:FlowRouter.getParam('idEquipo')})
				if (instance.subscriptionsReady()) {
					instance.navInstance.customTitle.set(Meteor.users.findOne(FlowRouter.getParam('idEquipo')).profile.name)
				}
		}
		else {
				let sub = instance.subscribe('simplePublish', 'Divisiones' ,{_id:FlowRouter.getParam('idDivision')})
				if (sub.ready()) {
					instance.navInstance.customTitle.set(Collections.Divisiones.findOne().nombre)
				}
		}

	})

})

Template.divisionUser.onRendered(function () {
	const instance = this
	Meteor.defer(() => {
		instance.navInstance = findOwnContext(document.querySelector('.js-back-nav'))
		instance.autorun(computation => {
			FlowRouter.watchPathChange()
			let hash = document.querySelector('li.tab a.active').hash,
				tab = hash.replace(/#/g, ''),
				query = FlowRouter.getQueryParam('tab'),
				search = document.querySelector('.js-search.search-icon'),
				close = document.querySelector('.js-app-search-close')
			if (query !== tab) {
				$('ul.app-tabs.tabs').tabs('select_tab', query)
			}
			if (tab !== 'js-tab-noticias' && search) {
				search.classList.add('hide-this')
			} else {
				if (search) {
					search.classList.remove('hide-this')
				}
				if (close) {
					close.click()
				}
			}
		})
	})
})

Template.divisionUser.events({

  'click .js-tab-partidos' (e, instance) {
    e.preventDefault()
    instance.selectedTab("partidosDivUser")
  },

  'click .js-tab-noticias' (e, instance) {
    e.preventDefault()
    instance.selectedTab("noticiasDivUser")
  },

  'click .js-tab-posiciones' (e, instance) {
    e.preventDefault()
    instance.selectedTab("posicionesDivUser")
  },

  'click .js-boton-proximos' (e, instance) {
    e.preventDefault()
    instance.proximos("selected");
    instance.resultados("non-selected");
    instance.btnpartidos(true);
  },

  'click .js-boton-resultados' (e, instance) {
    e.preventDefault()
    instance.resultados("selected");
    instance.proximos("non-selected");
    instance.btnpartidos(false);
  },

})

Template.partidosDivUser.onCreated(function () {
	const instance = this
	let limitDate = moment().subtract(7,'days')._d
	instance.loading = new ReactiveVar(true)
	instance.torneos = new ReactiveVar()

	instance.getPartidosTorneo = idTorneo => {
		let arrayPartidoIds
		if (instance.data.btnpartidos()) {
			 arrayPartidoIds = __.map(Collections.Partidos.find({idTorneo,estado:0,fechaPartido:{$gte:limitDate}},{sort:{fechaPartido:1}}).fetch(),i => {
				return i._id
			})
		}
		else {
			 arrayPartidoIds = __.map(Collections.Partidos.find({idTorneo,estado:{$gt:0}},{sort:{fechaPartido:1}}).fetch(),i => {
				return i._id
			})
		}
        return arrayPartidoIds
    }

	instance.autorun(computation => {
        let subEquipos = instance.subscribe('simplePublish', 'Users',{roles:['equipo'],idDivision:FlowRouter.getParam('idDivision')}),
			subLigas = instance.subscribe('simplePublish', 'Ligas', {_id:FlowRouter.getParam('idLiga')}),
			subDivision = instance.subscribe('simplePublish', 'Divisiones', {_id:FlowRouter.getParam('idDivision')}),
            subEventos = instance.subscribe('simplePublish', 'Eventos', {idDeporte:FlowRouter.getParam('idDeporte')}),
			subDeporte = instance.subscribe('simplePublish', 'Deportes',{_id:FlowRouter.getParam('idDeporte')}),
			subTorneos=instance.subscribe('simplePublish','Torneos',{idDivision:FlowRouter.getParam('idDivision'),vigente:true})
			if (subTorneos.ready()) {
				let torneoIds = () => {
					let ids=[]
					for (let i of Collections.Torneos.find().fetch()) {
						ids.push(i._id)
					}
					return ids
				}
				let subPartidos = instance.subscribe('simplePublish', 'Partidos', {idTorneo:{$in:torneoIds()}})
				if (instance.subscriptionsReady()) {
					let torneosDivisionAll = Collections.Torneos.find().fetch(),
						idEquipo = FlowRouter.getParam('idEquipo'),
						torneosDivisionFilter
					if (idEquipo) {
						torneosDivisionFilter = __.filter(torneosDivisionAll, i => {
							if (i.equipos && i.equipos.indexOf(idEquipo)!= -1) {
								return i
							}
						})
					}else {
						torneosDivisionFilter = torneosDivisionAll
					}
					let torneosDivision = 	__.map(torneosDivisionFilter, i => {
						let obj = {
							torneoId:i._id,
							torneo:i.nombre,
							divisionId : Collections.Divisiones.findOne()._id,
							division : Collections.Divisiones.findOne().nombre,
							ligaId : Collections.Ligas.findOne()._id,
							liga : Collections.Ligas.findOne().nombre,
							deporteId : Collections.Ligas.findOne().idDeporte,
							deporte : Collections.Deportes.findOne().nombre,
						}
						return obj
					})

					instance.torneos.set(torneosDivision)
					instance.loading.set(false)
				}
			}

    })

})

Template.partidosDivUser.events({
	'click .js-goto-partido' (e, instance) {
		e.preventDefault()
		FlowRouter.go('resumenPartido', {idPartido:this.idPartido})
	},
})

Template.noticiasDivUser.onCreated(function () {
	const instance = this
  if (FlowRouter.getParam('idEquipo')) {
    let idEquipo = FlowRouter.getParam('idEquipo')
    instance.filter = new ReactiveVar({equipo:idEquipo})
  } else {
    let idDivision = FlowRouter.getParam('idDivision')
    instance.filter = new ReactiveVar({division:idDivision})
  }
})

Template.posicionesDivUser.onCreated(function () {
  const instance = this
  instance.torneos=new ReactiveField();
  instance.posiciones=new ReactiveField();
  instance.autorun(function(){
    let torneosSub=instance.subscribe('simplePublish','Torneos',{idDivision:FlowRouter.getParam('idDivision'),vigente:true}),
        equiposSub=instance.subscribe('simplePublish','Users',{roles:['equipo'],idDivision:FlowRouter.getParam('idDivision')}),
        eventosSub=instance.subscribe('simplePublish','Eventos',{idDeporte:FlowRouter.getParam('idDeporte')})
    if(torneosSub.ready()&&equiposSub.ready()&&eventosSub.ready()) {
      let arrayTorneos = Collections.Torneos.find().fetch();
      if(FlowRouter.getParam('idEquipo')) {
        let idEquipo=FlowRouter.getParam('idEquipo'),
            indexArrayTorneos,
            filterTorneo = arrayTorneos.filter(function(tor) {
              if (tor.equipos){
                indexArrayTorneos=tor.equipos.indexOf(idEquipo)
                return indexArrayTorneos!=-1
              }
            })
        instance.torneos(filterTorneo)
      } else {
        instance.torneos(Collections.Torneos.find().fetch());
      }
      let torneosId=instance.torneos().map(function(x) {
        return x._id
      }),
      partidosSub=instance.subscribe('simplePublish','Partidos',{idTorneo:{$in:torneosId},estado:2.0})
      if (partidosSub.ready()) {
        let partidos=Collections.Partidos.find().fetch(),
            partidosId=partidos.map(function(x) {
              return x._id
        }),
        eventosPartidoSub=instance.subscribe('simplePublish','EventosPartido',{idPartido:{$in:partidosId}})
      }
      //Acaba partidos sub if
    }
    //Acaba torneos y equipos sub if
  });
  //Acaba autorun
})

Template.torneosSticker.onCreated(function () {

  const instance = this
  instance.openDD=new ReactiveField(false);

  instance.posiciones= function(tId) {
    let torneo=Collections.Torneos.findOne({_id:tId}),
        partidos=Collections.Partidos.find({idTorneo:tId}).fetch(),
        equipos=torneo.equipos || [],
        equipoInfos=Collections.Users.find({_id:{$in:equipos}}).fetch(),
        equipo={}
    for (let e of equipos) {
      equipo[e] = {
        jg:0,
        jp:0,
        jj:0,
      }
    }
    for (let partido of partidos) {
      let eventosDelPartido=Collections.EventosPartido.find({idPartido:partido._id}).fetch(),
          scoreEquipo = {}
      scoreEquipo[partido.idEquipoHome]=0
      scoreEquipo[partido.idEquipoAway]=0
      for (let evPar of eventosDelPartido) {
        let evento=Collections.Eventos.findOne({_id:evPar.idEvento})
        if (evPar.idEquipo) {
          let value
          if(evento.anotacion) {
            value=evento.puntuacion
          } else {
            value=0
          }
          scoreEquipo[evPar.idEquipo]+=value
        }
      }
      if (scoreEquipo[partido.idEquipoHome]>scoreEquipo[partido.idEquipoAway]) {
        equipo[partido.idEquipoHome].jg+=1
        equipo[partido.idEquipoHome].jj+=1
        equipo[partido.idEquipoAway].jp+=1
        equipo[partido.idEquipoAway].jj+=1
      } else if (scoreEquipo[partido.idEquipoHome]<scoreEquipo[partido.idEquipoAway]) {
        equipo[partido.idEquipoAway].jg+=1
        equipo[partido.idEquipoAway].jj+=1
        equipo[partido.idEquipoHome].jp+=1
        equipo[partido.idEquipoHome].jj+=1
      } else {
        equipo[partido.idEquipoHome].jj+=1
        equipo[partido.idEquipoAway].jj+=1
      }
    }
    posiciones=equipoInfos.map(function(x) {
      if (equipo[x._id].jj!=0){
        return {
          imageUrl:x.imagen.secure_url,
          name:x.profile.name,
          juegosGanados:equipo[x._id].jg,
          juegosPerdidos:equipo[x._id].jp,
          porcentaje:(equipo[x._id].jg/equipo[x._id].jj).toFixed(3)
        }
      } else {
        return {
          imageUrl:x.imagen.secure_url,
          name:x.profile.name,
          juegosGanados:equipo[x._id].jg,
          juegosPerdidos:equipo[x._id].jp,
          porcentaje:0
        }
      }

    })
    return __.orderBy(posiciones,['porcentaje'],['desc'])
    }
  })

Template.torneosSticker.events({
  'click .js-torneo-selector' (e, instance) {
    e.preventDefault();
	e.currentTarget.querySelector('.torneo-icon i.material-icons').classList.toggle('rotate-icon')
	e.currentTarget.classList.toggle('no-border')
    if (instance.openDD()) {
      instance.openDD(false);
    } else {
      instance.openDD(true);
    }
  },

})
