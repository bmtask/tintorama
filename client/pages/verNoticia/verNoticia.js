import {Collections} from "/lib/collections/schema.js"

Template.verNoticia.onCreated(function(){
  const instance = this
  instance.noticiaActual=new ReactiveField();
  instance.fecha=new ReactiveField();
  instance.hora=new ReactiveField();
  instance.division=new ReactiveField();
  instance.equipo=new ReactiveField();
  instance.autorun(function(){
    let data={_id:FlowRouter.getParam('idNews')},
        noticiasSub=instance.subscribe('simplePublish','Noticias',data);
    if(noticiasSub.ready()){
      instance.noticiaActual(Collections.Noticias.findOne());
      instance.fecha(moment(instance.noticiaActual().fecha).format("D-MMM-YYYY h:mm a"))
      let idDiv={_id:instance.noticiaActual().division},
          idEquipo={_id:instance.noticiaActual().equipo}
          divisionSub=instance.subscribe('simplePublish',"Divisiones",idDiv),
          equipoSub=instance.subscribe('simplePublish',"Users",idEquipo)
      if(divisionSub.ready()&&equipoSub.ready()){
        instance.division(Collections.Divisiones.findOne());
        instance.equipo(Collections.Users.findOne(idEquipo));
      }
    }
  });

});

Template.verNoticia.events({

  'click .js-edit-noticia' (e, instance) {
    e.preventDefault()
    let nId=FlowRouter.getParam('idNews');
    FlowRouter.go('editarNoticia', {idNews:nId});
  },

})
