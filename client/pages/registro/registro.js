Template.registro.events({

  'click .js-register-button' (e, instance) {
    e.preventDefault();
    let pNombre=instance.find('.js-nombre-registro').value,
        apellido=instance.find('.js-apellido-registro').value
        nombre=pNombre+' '+apellido,
        eMail=instance.find('.js-email-registro').value,
        pass=instance.find('.js-pass-registro').value,
        confirmPass=instance.find('.js-confirmPass-registro').value,
        doc={
          email:eMail,
          password:pass,
          confirmPassword:confirmPass,
          profile:{
            name:nombre,
          }
        }
    if (pNombre&&apellido&&eMail&&pass&&confirmPass){
      if(pass==confirmPass) {
        Meteor.call('createUserClient',doc,function(e,r){
          if(e){
            Materialize.toast('Error al registrar usuario', 3000, 'red')
          } else {
            Materialize.toast('Registro exitoso', 2000, 'green')
            FlowRouter.go('/Login');
          }
        });
      } else {
        Materialize.toast('Las contraseñas no coinciden.', 4000, 'red')
      }
    } else {
      Materialize.toast('Favor de llenar todos los campos', 4000, 'red')
    }
  },

})
