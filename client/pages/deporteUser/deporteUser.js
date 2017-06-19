import { Collections } from "/lib/collections/schema"

Template.deporteUser.onCreated(function () {
  const instance = this
  let idDeporte= FlowRouter.getParam('idDeporte')
  instance.deporteActual=new ReactiveField();
  instance.ligas=new ReactiveField();
  instance.autorun(function(){
    let ligasSub=instance.subscribe('simplePublish','Ligas',{idDeporte}),
		deporteSub = instance.subscribe('simplePublish', 'Deportes',{_id:idDeporte})
    if(instance.subscriptionsReady()){
      instance.ligas(Collections.Ligas.find().fetch());
	  instance.navInstance.customTitle.set(Collections.Deportes.findOne(idDeporte).nombre)
    }
  });

})

Template.deporteUser.onRendered(function () {
	const instance = this
	Meteor.defer(() => {
		instance.navInstance = findOwnContext(document.querySelector('.js-back-nav'))

	})
})

Template.deporteUser.events({

  'click .js-liga-selector' (e, instance) {
    e.preventDefault()
    let dId=FlowRouter.getParam('idDeporte'),
        lId=this.info._id;
    FlowRouter.go('ligaUser', {idDeporte:dId, idLiga:lId});
  },

})
