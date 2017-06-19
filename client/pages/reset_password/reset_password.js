Template.reset_password.events({
  'click #resetPassButton': function(e){
    e.preventDefault();
    var password = $("#newPassword").val();
    if(password !== $("#confirmNewPassword").val()){
      Materialize.toast('Las contraseñas no coinciden', 4000,'red');
      $("#newPassword").attr("data-error","no coinciden");
      $("#confirmNewPassword").attr("data-error","no coinciden");
    }
    else{
      Accounts.resetPassword(FlowRouter.current().params.token,password,function(r){
        if(r){
          Materialize.toast('Favor de Ingresar Contraseñas', 4000);
        }
        else {
          Materialize.toast('Contraseña modificada correctamente', 4000);
        }
      });
    }
  }
});
