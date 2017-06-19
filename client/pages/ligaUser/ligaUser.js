import { Collections } from "/lib/collections/schema"

Template.ligaUser.onCreated(function () {
  const instance = this
  let idLiga = FlowRouter.getParam('idLiga')
  instance.divisiones=new ReactiveField();
  instance.autorun(function(){
    let divisionesSub=instance.subscribe('simplePublish','Divisiones',{idLiga}),
		ligaSub=instance.subscribe('simplePublish', 'Ligas', {_id:idLiga})
    if(instance.subscriptionsReady()){
      instance.divisiones(Collections.Divisiones.find().fetch());
	  instance.navInstance.customTitle.set(Collections.Ligas.findOne(idLiga).nombre)
    }
  });

})

Template.ligaUser.onRendered(function () {
	const instance = this
	Meteor.defer(() => {
		instance.navInstance = findOwnContext(document.querySelector('.js-back-nav'))

	})
})

Template.ligaUser.events({

  'click .js-division-selector' (e, instance) {
    e.preventDefault()
    let dId=FlowRouter.getParam('idDeporte'),
        lId=FlowRouter.getParam('idLiga'),
        divId=this.info._id;
    FlowRouter.go('divisionUser', {idDeporte:dId, idLiga:lId,idDivision:divId});
  },

})
