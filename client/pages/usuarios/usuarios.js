import { Users } from "/lib/collections/users.js"
import { tabularTable } from "/client/components/tabularTable/tabularTable.js"

Template.usuarios.onRendered(function () {
  let instance = this
  $('ul.tabs').tabs()
  tabularTable (instance, {
    tableUsers: {
    }
	})
})

Template.usuarios.onCreated(function () {
  let instance = this
  instance.dict = new ReactiveDict()
  this.search = new ReactiveVar()
  instance.selectedUsuario = new ReactiveVar()
  let cardOptions = {
      cardEventClass:"andoni-prueba-aal",
      circleColor:"#ad1457",
      iconType:true,
      iconName:'android',
      iconHeight:'36px',
      title:'Lorem Ipsum Lorem IpsumLorem Ipsum'
  }
  instance.pruebaOptions = new ReactiveVar(cardOptions)
  instance.autorun(function () {})

})

Template.usuarios.onDestroyed(function () {
  if (document.querySelector('.lean-overlay')) {
    document.querySelector('.lean-overlay').click()
  }
})

Template.usuarios.events({
  'click #agregarUsuario' (e){
    e.preventDefault()
    $('#modalAgregarUsuario').openModal();
    $('select').material_select();

  },
  "click .js-editUsuario"(e,template){
    e.preventDefault();
    template.selectedUsuario.set(Meteor.users.findOne(e.currentTarget.getAttribute('rel')));
    $('#modalEditUsuario').openModal();
    Meteor.defer(function () {
      $('select').material_select();
    });
  },
  "click .js-blockUser"(e,template){
    e.preventDefault();
    template.selectedUsuario.set(Meteor.users.findOne(e.currentTarget.getAttribute('rel')));
    $('#modalblockUsuario').openModal({
      ready: function (modal, trigger) {
        $("#modalblockUsuario input.select-dropdown").parent().parent().parent().hide()
      }
    });
  },
  "click .js-unBlockUser"(e,template){
    e.preventDefault();
    template.selectedUsuario.set(Meteor.users.findOne(e.currentTarget.getAttribute('rel')));
    $('#modalblockUsuario').openModal({
      ready: function (modal, trigger) {
        $("#modalblockUsuario input.select-dropdown").parent().parent().parent().hide()
      }
    });
  },
})

Template.editUsuario.helpers({
  rol1(){
    // console.log(["admin"], Template.instance().data.usuario.roles[0]);
    
    if(Template.instance().data.usuario.roles == "admin"){

      return "selected"
    }
  },
})


Template.editUsuario.events({
  'submit .js-editar-usuario-form' (e,template) {
    e.preventDefault()
    let obj = {}
    let t = Blaze.getView(document.querySelector('.catalogoUsuarios_'))
    let user=t.templateInstance().selectedUsuario.get()
    obj.$set={};
    obj.$set.profile = {};
    obj.$set.profile.name= $('#editNombreUsuario').val();
    obj.$set.emails = [{}]
    obj.$set.emails[0].address = $('#editemail').val()
    switch($('#editselectRol').val()){
      case '1':    obj.$set.roles = ["admin"];
      break;
    }
    if ($('#editNombreUsuario').val() === "" || $('#editemail').val() === "") {
      Materialize.toast('No Puede Haber Campos Vacios',4000,'red')
    } else{
      Meteor.call('updateProfile',user._id,obj, function(error,result){
        if (error) {
          Materialize.toast('Hubo un problema con la actualización.'+error,4000,'red')
        } else{
          Materialize.toast('El Usuario se  ha modificado exitosamente.',4000,'blue darken-4')
          document.querySelector('.js-agregar-usuario-form').reset()
          Materialize.updateTextFields()
          $('#modalEditUsuario').closeModal()
        }
      })
    }
  },
  'click .js-usuarios-edit-cancel' (e) {
    e.preventDefault()
    $('#modalEditUsuario').closeModal()
  },
})

Template.usuarios.events({
  'click .addCurso' (e) {
    e.preventDefault()
    $('#modalAgregarUsuario').openModal()
    // $('select').material_select();

  },

  'submit .js-agregar-usuario-form' (e) {
    e.preventDefault()
    let obj = {}
    obj.profile = {};
    obj.profile.name= $('#nombreUsuario').val()+" "+$("#apellidoUsuario").val();
    obj.email = $('#email').val();
    switch($('#selectRol').val()){
      case '1':    obj.roles = ["admin"];
      break;
    }
    obj.password = $('#password').val();
    if (obj.profile === "" || obj.email === "" || obj.password === "") {
      Materialize.toast('No Puede Haber Campos Vacios',4000,'red')
    } else{
      Meteor.call('createUserCarmar',obj, function(error,result){
        if (error) {
          Materialize.toast('Hubo Un Problema Con La Actualización',4000,'red')
        } else{
          Materialize.toast('El Usuario Se Ha Generado Con Éxito',4000,'blue darken-4')
          $('#modalAgregarUsuario').closeModal()
          $('#nombreUsuario').val('')
          $('#apellidoUsuario').val('')
          $('#email').val('')
          $('#password').val('')
          document.querySelector('.js-agregar-usuario-form').reset()
          Materialize.updateTextFields()

        }
      })
    }
  },
  'click .js-usuarios-agregar-cancel' (e){
    e.preventDefault()
    // document.querySelector('.js-agregar-usuario-form').reset()
    // Materialize.updateTextFields()
    $('#modalAgregarUsuario').closeModal()
  },


})

Template.blockUsuario.events({
  'click .js-cancel-button-unblock-usuario' (e) {
    e.preventDefault();
    let t = Blaze.getView(document.querySelector('.catalogoUsuarios_'))
    let user=t.templateInstance().selectedUsuario.get()
    if(user.bloqueado){
      Meteor.call('unblockUser',user._id, function(error,result){
        if (error) {
          Materialize.toast('Hubo Un Problema Con La Actualización',4000,'red')
        } else{
          Materialize.toast('El Usuario se ha desbloqueado',4000,'blue darken-4')
          $('#modalblockUsuario').closeModal()
        }
      })
    }else{
      Meteor.call('blockUser',user._id, function(error,result){
        if (error) {
          Materialize.toast('Hubo Un Problema Con La Actualización',4000,'red')
        } else{
          Materialize.toast('El Usuario se ha Bloqueado',4000,'blue darken-4')
          $('#modalblockUsuario').closeModal()
        }
      })
    }

  },
  'click .js-cancel-button-block-usuario' (e) {
    e.preventDefault()
    $('#modalblockUsuario').closeModal()
  },

})
