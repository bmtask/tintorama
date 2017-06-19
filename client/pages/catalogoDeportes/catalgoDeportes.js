import { Collections } from "/lib/collections/schema"

Template.catalogoDeportes.onCreated(function(){

  const instance=this;
  instance.deportes=new ReactiveField();
  instance.deportesFiltro=new ReactiveField({});
  instance.img=new ReactiveField();
  instance.autorun(function(){
    let deportesSub=instance.subscribe('deportes',instance.deportesFiltro());
    if (deportesSub.ready()){
      instance.deportes(Collections.Deportes.find().fetch())
    }
  });
  instance.modalOptions={
    complete(){
      $('.js-nombre-deporte').val('');
      if(instance.img()){
        S3.delete(instance.img().relative_url,function(e,r){
          if(e){
            console.log(e)}
          else{
            instance.img(null);
            document.querySelector('.js-imagen-agregada').value=null
          }
        });
      }
    }
  };

});

Template.catalogoDeportes.events({

  'submit form'(e){
    e.preventDefault();
  },

  'keyup .js-busqueda-deportes' (e, instance) {
    let search=e.currentTarget.value;
    let filtro={};
    if(search!==''){
      filtro.nombre={
        $regex: ".*" + search + ".*",
  			$options: "i"
      }
    }
    instance.deportesFiltro(filtro);
  },

  'click .add-deporte'(e){
    e.preventDefault();
    $('#addDeporteModal').openModal({dismissible:false});
    $('.js-nombre-deporte').focus();
  },

  'change .js-imagen-agregada'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada').files;
    if(instance.img()){
      S3.delete(instance.img().relative_url,function(e,r){
        if(e){
          console.log(e);}
        else{
          instance.img(null);
        }
      });
    }
    S3.upload(
      {files: imageInput,path: 'temporary'},
      (err, res) => {
        if (err) {
          Materialize.toast('Error al subir imagen al servidor', 2000, 'red');
        } else {
          instance.img(res);
        }
      }
    );
  },

  'click .js-deporte-agregar-cancel'(e,instance){
    e.preventDefault();
    $('#addDeporteModal').closeModal(instance.modalOptions);
  },

  'click .js-deporte-agregar-accept'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada').files;
    let nombre=$('.js-nombre-deporte').val();
    let data={nombre:nombre}
    if (imageInput.length===1&&nombre!=''){
      Meteor.call('createNewSport',data,function(error,result){
        if (error){
          Materialize.toast('Error en actualizacion de servidor', 2000, 'red');
        }
        else{
          let sportId=result;
          S3.upload(
            {files: imageInput,path: sportId},
            (err, res) => {
              if (err) {
                Materialize.toast('Error al subir imagen al servidor', 2000, 'red');
              } else {
                let udData={
                  $set:{
                    image:res
                  }
                }
                Meteor.call('updateSport',sportId,udData,function(e,r){
                  if(e){
                    Materialize.toast('Error en actualizacion de servidor', time, 'color');
                  }
                  else{
                    Materialize.toast('Deporte agregado con éxito', 2000, 'green');
                    $('#addDeporteModal').closeModal(instance.modalOptions);
                  }
                })
              }
            }
          );
        }
      });
    }
    else{
      Materialize.toast('Favor de llenar los campos', 2000, 'red')
    }
  },

  'click .js-deporte-card' (e, instance) {
    e.preventDefault();
    let dId=e.currentTarget.getAttribute('rel');
    FlowRouter.go('detalleDeporte', {id:dId});
  },

});
