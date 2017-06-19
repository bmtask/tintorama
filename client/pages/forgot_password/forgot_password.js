Template.forgot_password.events({
  'click #forgotPassword':function(e){
    e.preventDefault()
    var email = $('#forgotEmail').val()
    console.log(email)
    Accounts.forgotPassword({email:email},function(r){
      if(r){
        console.log(r)
        Materialize.toast('Favor de ingresar un correo electrónico.', 4000);

      }
      else{
        Session.set('Enviar',true);
        Materialize.toast('Se envió un correo para reestablecer su contraseña.', 4000);
      }
    });
  },
  'click #regresaHome':function(){
    Session.clear('Enviar');
    FlowRouter.go("/");
  }
});

Template.forgot_password.helpers({
  "Enviar": function(){
    return Session.get('Enviar');
  },
  "Email": function(){
    var email = $('#forgotEmail').val();
    return email;
  }
});
