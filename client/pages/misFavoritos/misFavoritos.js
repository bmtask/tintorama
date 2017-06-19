import { Collections } from "/lib/collections/schema"


Template.misFavoritos.onCreated(function () {
  const instance = this
  instance.equipos=new ReactiveField();
  instance.divisiones=new ReactiveField();
  instance.divisionesNoFav=new ReactiveField();
  instance.autorun(function() {
	let divisionesSub=instance.subscribe('simplePublish','Divisiones',{})
    if (Meteor.user().favoritos&&Meteor.user().favoritos.equipos) {
      let idEquipos=Meteor.user().favoritos.equipos;
      ligasSub=instance.subscribe('simplePublish','Ligas',{});
      equiposSub=instance.subscribe('simplePublish','Users',{_id:{$in:idEquipos}})
      if (equiposSub.ready()&&ligasSub.ready()){
        instance.equipos(Collections.Users.find({_id:{$in:idEquipos}}).fetch())
      }
    }
    if (Meteor.user().favoritos&&Meteor.user().favoritos.divisiones) {
      let idDivisiones=Meteor.user().favoritos.divisiones;
      if (divisionesSub.ready()){
        instance.divisiones(Collections.Divisiones.find({_id:{$in:idDivisiones}}).fetch())
      }
    }
  })

})

Template.misFavoritos.onRendered(function () {
  const instance = this
  let navInstance = Blaze.getView(document.querySelector('.js-app-nav-selector')).templateInstance();
  navInstance.customTitle.set("Mis Favoritos")
  document.querySelector('.js-back-nav').addEventListener("click", () => {
		FlowRouter.go('homeUsuario')
	})

})

Template.misFavoritos.events({

  'click .js-add-favorite' (e, instance) {
    e.preventDefault();
    FlowRouter.go('addFavorite')
  },

})

Template.favSticker.onCreated(function () {
  const instance = this
  instance.liga=new ReactiveField();
  instance.division=new ReactiveField();

})

Template.favSticker.events({
  'click .js-click-fav' (e, instance) {
    e.preventDefault();
    if (this.info.idLiga) {
      let idDiv=this.info._id,
          idLiga=this.info.idLiga;
      instance.liga(Collections.Ligas.findOne({_id:idLiga}));
      let liga=instance.liga(),
          idDeporte=liga.idDeporte,
          rData={
            idDeporte:idDeporte,
            idLiga:idLiga,
            idDivision:idDiv
          }
      FlowRouter.go('divisionUser',rData)
    } else {
      let idEquipo=this.info._id,
          idDiv=this.info.idDivision;
      instance.division(Collections.Divisiones.findOne({_id:idDiv}));
      let division=instance.division()
		  let idLiga=division.idLiga
      instance.liga(Collections.Ligas.findOne({_id:idLiga}));
      let liga=instance.liga(),
          idDeporte=liga.idDeporte,
          rData={
            idDeporte:idDeporte,
            idLiga:idLiga,
            idDivision:idDiv,
            idEquipo:idEquipo
          }
      FlowRouter.go('equipoUser',rData)
    }


  }
})
