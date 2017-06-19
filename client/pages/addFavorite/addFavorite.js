import { Collections } from "/lib/collections/schema"

Template.addFavorite.onCreated(function () {
  const instance = this
  instance.templateActual=new ReactiveField("deporteYliga");
  instance.deportes=new ReactiveField();
  instance.divisiones=new ReactiveField();
  instance.ligaActual=new ReactiveField();
  instance.autorun(function() {
    let deportesSub=instance.subscribe('simplePublish','Deportes',{}),
        ligasSub=instance.subscribe('simplePublish','Ligas',{}),
        divisionesSub=instance.subscribe('simplePublish','Divisiones',{}),
        equiposSub=instance.subscribe('simplePublish',"Users",{})
    if(deportesSub.ready()&&ligasSub.ready()&&divisionesSub.ready()&&equiposSub.ready()){
      instance.deportes(Collections.Deportes.find().fetch());
    }
    let title
    if (instance.templateActual()=="deporteYliga") {
      title = "Agregar Favorito"
    } else {
      title = "Elegir División o Equipo"
    }
    let navInstance = Blaze.getView(document.querySelector('.js-app-nav-selector')).templateInstance();
    Meteor.defer(() => {
      navInstance.customTitle.set(title)
    })

  });
  instance.ligas= function(data) {
    return Collections.Ligas.find({idDeporte:data}).fetch();
  };
  instance.equipos= function(data) {
    return Collections.Users.find({idDivision:data}).fetch();
  };
})

Template.addFavorite.onRendered(function () {
  const instance = this
  document.querySelector('.js-back-nav').addEventListener("click", () => {
		if (instance.templateActual()=="deporteYliga") {
      FlowRouter.go("misFavoritos");
    } else {
      instance.templateActual("deporteYliga");
    }
	})

})

Template.addFavorite.onDestroyed(function () {
  document.querySelector('.js-back-nav').removeEventListener("click", () => {
		if (instance.templateActual()=="deporteYliga") {
      FlowRouter.go("misFavoritos");
    } else {
      instance.templateActual("deporteYliga");
    }
	})
})


Template.sportsSticker.onCreated(function () {
  const instance = this
  instance.openDD=new ReactiveField(false);

});

Template.sportsSticker.events({

  'click .js-deporte-selector' (e, instance) {
    e.preventDefault();
    if (instance.openDD()) {
      instance.openDD(false);
    } else {
      instance.openDD(true);
    }
  },

})

Template.ligasSticker.events({
  'click .js-liga-selector' (e, instance) {
    e.preventDefault();
    let lId= instance.data.parent.ligaActual(this.liga._id);
    instance.data.parent.templateActual('divisionYequipo')
    instance.data.parent.divisiones(Collections.Divisiones.find({idLiga:lId}).fetch());
  },
})


Template.divisionesSticker.onCreated(function () {
  const instance = this
  instance.openDD=new ReactiveField(false);
  instance.favorite=new ReactiveField(false);
  instance.autorun(() => {
    if (Meteor.user().favoritos&&Meteor.user().favoritos.divisiones){
      let indexDivision=Meteor.user().favoritos.divisiones.indexOf(this.data.division._id)
      if(indexDivision!=-1) {
        instance.favorite(true);
      } else {
        instance.favorite(false);
      }
    }
  })
});

Template.divisionesSticker.events({

  'click .js-division-selector' (e, instance) {
    e.preventDefault();
    if (instance.openDD()) {
      instance.openDD(false);
    } else {
      instance.openDD(true);
    }
  },

  'click .js-fav-div' (e, instance) {
    let data = (this.division._id)
    Meteor.call('agregarDivisionFavorita', Meteor.userId(), data)
  },

})

Template.equiposSticker.onCreated(function () {
  const instance = this
  instance.favoriteEq=new ReactiveField(false);
  instance.autorun(() => {
    if (Meteor.user().favoritos&&Meteor.user().favoritos.equipos){
      let indexEquipo=Meteor.user().favoritos.equipos.indexOf(this.data.equipo._id)
      if(indexEquipo!=-1) {
        instance.favoriteEq(true);
      } else {
        instance.favoriteEq(false);
      }
    }
  })

})

Template.equiposSticker.events({

  'click .js-fav-team' (e, instance) {
    let data = (this.equipo._id)
    Meteor.call('agregarEquipoFavorito', Meteor.userId(), data)
  },

})
