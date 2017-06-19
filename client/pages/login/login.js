Template.login.onCreated(function () {
  let instance = this
  instance.date = moment(new Date()).format('DD / MMMM / YYYY')
})
Template.forgot_password.onCreated(function () {
  let instance = this
  instance.date = moment(new Date()).format('DD / MMMM / YYYY')
})
Template.login.events({
  'click #loginButton':function(e){
    e.preventDefault();
    if ($('#loginEmail').val()==='' || $('#loginPassword').val()=='') {

      Materialize.toast('Favor de Ingresar Usuario y Contraseña',4000)
    }else {
      var email = $('#loginEmail').val();
      var password = $('#loginPassword').val();

      Meteor.loginWithPassword(email,password,function(error){
        if(error){
          console.log(error);
          Materialize.toast(error.reason,4000);
        }
        else{
          Materialize.toast("Inicio de Sesión Exitoso",4000,"toast-color");
          switch(Meteor.user().roles[0]) {
              case 'usuario':
                  FlowRouter.go("homeUsuario");
                  break;
              case 'visor':
                  FlowRouter.go("homeVisor");
                  break;
              case 'admin':
                  FlowRouter.go("home");
                  break;
              case 'liga':
                  FlowRouter.go("home");
                  break;
          }
        }
      });
    }
  },
  'click .omb_btn-facebook': function(e){
		e.preventDefault();
    Meteor.loginWithFacebook({
			requestPermissions: ['email'/*, 'user_about_me', 'user_birthday', 'user_location', 'publish_pages', 'publish_actions'*/]
		}, function (err) {
      if (err){
        Materialize.toast("error al login con facebook"+err,4000)
			} else {
        Materialize.toast("login successfull",4000)
        if (!Meteor.user().emails) {
          Meteor.call('socialMediaUserReplaceContact',Meteor.user())
          FlowRouter.go("homeUsuario");
        }else{
          FlowRouter.go("homeUsuario");
        }
			}
		});
	},
  'click .omb_btn-google': function(e){
    e.preventDefault();
    Meteor.loginWithGoogle({
			requestPermissions: ['email', 'profile']
		}, function (err) {
			if (err){
        Materialize.toast("error al login con google"+err,4000);
			} else {
        Materialize.toast("login successfull",4000)
        if (!Meteor.user().emails) {
          Meteor.call('socialMediaUserReplaceContact',Meteor.user())
        }
			}
		});
  }
});
