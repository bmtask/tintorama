import { Collections } from "/lib/collections/schema"
import { callPromise } from "/lib/utils/asyncMethod.js"

Template.detalleDeporte.onRendered(function(){
  $('ul.tabs').tabs();
});

Template.detalleDeporte.onCreated(function () {
  const instance = this
  const cardPerfilSettings = {
      // Especificaciones de titulo
      titleFontSize:'30px',
      titleFont:"'Open Sans', sans-serif",
      titleFontWeight:"",
      titleColor:'brown',
      // Especificaciones de subtitulo
      subTitleFontSize:'20px',
      subTitleFont:"'Merriweather Sans', sans-serif",
      subTitleFontWeight:'lighter',
      subTitleColor:'#4dd0e1',
      // Color boton
      circleColor:"#1e3447",
      // Especificaciones de icono adentro del boton
      iconType:true,
      iconName:'edit',
      iconHeight:'24px',
      iconColor:'#fff',
      // Clase de javascript para evento en boton
      eventClass:'js-edit-sport',
      // En caso de tener mas de una tarjeta en la misma vista utilizar containerClass que es la clase
      // del elemento justo encima de la tarjeta
      containerClass:''
  }
  instance.tableJE=new ReactiveField({
    addBtn: 'js-agregar-juegoEspecial-modal',
    hide		: "length",
  });
  instance.tableEventos=new ReactiveField({
    addBtn: 'js-agregar-evento-modal',
    hide		: "length",
  });
  instance.infoDeporteSettings = new ReactiveField();
  instance.infoDeporteSettings(cardPerfilSettings);
  instance.img = new ReactiveField();
  instance.deporteActual=new ReactiveField();
  instance.selectedEvento=new ReactiveField();
  instance.updating = new ReactiveField();
  instance.tempStatusCB = new ReactiveField();
  instance.tempStatusCBedit = new ReactiveField();
  instance.idDeporte=new ReactiveField({idDeporte:FlowRouter.getParam('id')});
  instance.verificador=new ReactiveField(instance.idDeporte());
  instance.autorun(function(){
      let data={_id:FlowRouter.getParam('id')};
      let deportesSub=instance.subscribe('deportes',data);
      if(deportesSub.ready()){
        instance.deporteActual(Collections.Deportes.findOne());
      }
    });
  instance.sportId={_id:FlowRouter.getParam('id')};
  instance.tempScore=new ReactiveField({valor:0});
  instance.modalOptions={
      complete(){
        document.querySelector('.js-nombre-deporte').value = null
        document.querySelector('.js-imagen-agregada').value = null

        if(instance.img()){
          S3.delete(instance.img().relative_url,function(e,r){
            if(e){
              console.log(e)}
            else{
              instance.img(null);
            }
          });
        }
      }
    };
  instance.modalOptsJE={
      complete(){
        document.querySelector('.js-nombre-juegoEspecial').value = null
      }
    };
  instance.modalOptEvento={
    dismissible:false,
    complete(){
      document.querySelector('.js-imagen-agregada-evento').value= null;
      document.querySelector('.js-nombre-add-evento').value = null;
      document.querySelector('.js-tituloPantalla-add-evento').value = null;
      document.querySelector('.js-checkbox-eventoN-addE').checked = false;
      document.querySelector('.js-anotacion-addE').checked = false;
      instance.tempScore({valor:0});
      if(instance.img()){
        S3.delete(instance.img().relative_url,function(e,r){
          if(e){
            console.log(e)}
          else{
            instance.img(null);
          }
        });
      }
    },
  };
  instance.modalOptEventoEdit={
    dismissible:false,
    ready(){
      document.querySelector('.js-checkbox-eventoN-editE').checked=instance.selectedEvento().evento;
    },
    complete(){
      instance.selectedEvento(null);
      if(instance.img()){
        S3.delete(instance.img().relative_url,function(e,r){
          if(e){
            console.log(e)}
          else{
            instance.img(null);
          }
        });
      }
    },
  };
});

Template.detalleDeporte.events({

  //MODAL: EDICION DE DEPORTE
  'click .js-edit-sport'(e,instance){
    e.preventDefault();
    $('#updateDeporteModal').openModal();
    $('.js-nombre-deporte').focus();
  },

  'click .js-deporte-editar-cancel'(e,instance){
    e.preventDefault();
    $('#updateDeporteModal').closeModal(instance.modalOptions);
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

  'click .js-deporte-editar-accept':async function(e,instance){
    e.preventDefault();
    const parent=this.parent;
    let imageInput=document.querySelector('.js-imagen-agregada').files;
    let nombre=$('.js-nombre-deporte').val();
    let nameData={$set:{nombre:nombre}};
    let sportId=parent.sportId._id;
    let eCounter=0;
    parent.updating(true)
    if(imageInput.length==0 && nombre==''){
      Materialize.toast('Favor de llenar los campos o cancelar.', 2000, 'red')
    }
    if (nombre!=''){
      var update;
      update = await callPromise(Meteor.call,'updateSport',sportId,nameData);
      if(update){
        Materialize.toast('Nombre actualizado con éxito', 3000, 'green');
        eCounter=eCounter+1;
        $('.js-nombre-deporte').val('');
      }else{
        Materialize.toast('Error al actualizar el nombre', 2000, 'red');
        eCounter=eCounter-1;
      }
    }
    if(imageInput.length===1 && instance.img()){
      update = await callPromise(S3.delete,parent.deporteActual().image.relative_url);
      if(update){
        let update2 = await callPromise(S3.upload,{files: imageInput,path: sportId._id});
        if(update2){
          let udData={
            $set:{
                image:update2
            }
          }
          let update3 = await callPromise(Meteor.call,'updateSport',sportId,udData);
          if(update3){
            Materialize.toast('Imagen actualizada con éxito', 2000, 'green');
            eCounter=eCounter+1
          }
          else{
            Materialize.toast('Error en actualizacion de servidor', 2000, 'color');
              eCounter=eCounter-1
          }
        }
        else{
          Materialize.toast('Error al actualizar imagen.', 3000, 'red');
        }
      }else{
        console.log(e);
      }
    }
    if(eCounter>=1){
        parent.updating(false)
        $('#updateDeporteModal').closeModal(instance.modalOptions);
        Materialize.toast('Deporte actualizado exitosamente.', 2000, 'green')
    }
    else {
        parent.updating(false)
    }
  },

  'submit .js-update-deporte-form':async function(e,instance){
    e.preventDefault();
    const parent=this.parent;
    let imageInput=document.querySelector('.js-imagen-agregada').files;
    let nombre=$('.js-nombre-deporte').val();
    let nameData={$set:{nombre:nombre}};
    let sportId=parent.sportId._id;
    let eCounter=0;
    parent.updating(true)
    if(imageInput.length==0 && nombre==''){
      Materialize.toast('Favor de llenar los campos o cancelar.', 2000, 'red')
    }
    if (nombre!=''){
      var update;
      update = await callPromise(Meteor.call,'updateSport',sportId,nameData);
      if(update){
        Materialize.toast('Nombre actualizado con éxito', 3000, 'green');
        eCounter=eCounter+1;
        $('.js-nombre-deporte').val('');
      }else{
        Materialize.toast('Error al actualizar el nombre', 2000, 'red');
        eCounter=eCounter-1;
      }
    }
    if(imageInput.length===1 && instance.img()){
      update = await callPromise(S3.delete,parent.deporteActual().image.relative_url);
      if(update){
        let update2 = await callPromise(S3.upload,{files: imageInput,path: sportId._id});
        if(update2){
          let udData={
            $set:{
                image:update2
            }
          }
          let update3 = await callPromise(Meteor.call,'updateSport',sportId,udData);
          if(update3){
            Materialize.toast('Imagen actualizada con éxito', 2000, 'green');
            eCounter=eCounter+1
          }
          else{
            Materialize.toast('Error en actualizacion de servidor', 2000, 'color');
              eCounter=eCounter-1
          }
        }
        else{
          Materialize.toast('Error al actualizar imagen.', 3000, 'red');
        }
      }else{
        console.log(e);
      }
    }
    if(eCounter>=1){
        parent.updating(false)
        $('#updateDeporteModal').closeModal(instance.modalOptions);
        Materialize.toast('Deporte actualizado exitosamente.', 2000, 'green')
    }
    else {
        parent.updating(false)
    }
  },

  //MODAL: AGREGAR JUEGO ESPECIAL
  'click .js-agregar-juegoEspecial-modal'(e,instance){
    e.preventDefault();
    $('.js-nombre-juegoEspecial').val('');
    $('#addJuegoEspecial').openModal();
    $('.js-nombre-juegoEspecial').focus();
  },

  'click .js-juegoEspecial-add-cancel'(e,instance){
    e.preventDefault();
    $('#addJuegoEspecial').closeModal(instance.modalOptsJE);
  },

  'click .js-juegoEspecial-add-accept'(e,instance){
    e.preventDefault();
    const parent=this.parent;
    let sportId=parent.sportId._id;
    let nombre=$('.js-nombre-juegoEspecial').val();
    let dataObj={nombre:nombre,idDeporte:sportId,bloqueado:false};
    if(nombre!=''&&sportId!=''){
      parent.updating(true);
      Meteor.call('createJuegoEspecial', dataObj,function(e,r){
        if(e){
          Materialize.toast('Hubo un error al actualizar', 2000, 'red')
        }
        else{
          Materialize.toast('Juego agregado exitosamente.', 2000, 'green')
          instance.verificador({_id:'fake'})
          Meteor.defer(function(){
            instance.verificador(instance.idDeporte())
          });
          $('#addJuegoEspecial').closeModal(instance.modalOptsJE);
        }
      });
      parent.updating(false);
    }
    else{
      Materialize.toast('Favor de nombrar un juego o cancelar', 2000, 'red')
    }
  },

  'submit .js-add-juegoEspecial-form'(e,instance){
    e.preventDefault();
    const parent=this.parent;
    let sportId=parent.sportId._id;
    let nombre=$('.js-nombre-juegoEspecial').val();
    let dataObj={nombre:nombre,idDeporte:sportId,bloqueado:false};
    if(nombre!=''&&sportId!=''){
      parent.updating(true);
      Meteor.call('createJuegoEspecial', dataObj,function(e,r){
        if(e){
          Materialize.toast('Hubo un error al actualizar', 2000, 'red')
        }
        else{
          Materialize.toast('Juego agregado exitosamente.', 2000, 'green')
          instance.verificador({_id:'fake'})
          Meteor.defer(function(){
            instance.verificador(instance.idDeporte())
          });
          $('#addJuegoEspecial').closeModal(instance.modalOptsJE);
        }
      });
      parent.updating(false);
    }
    else{
      Materialize.toast('Favor de nombrar un juego o cancelar', 2000, 'red')
    }
  },

  //MODAL: EDICION DE JUEGO ESPECIAL
  'click .js-editar-juego'(e,instance){
    e.preventDefault();
    $('.js-nombre-edit-juegoEspecial').val(this.self.nombre);
    $('#editJuegoEspecial').openModal();
    $('.js-nombre-edit-juegoEspecial').focus();
    return id=this.self._id;
  },

  'click .js-juegoEspecial-edit-cancel'(e,instance){
    e.preventDefault();
    $('#editJuegoEspecial').closeModal(instance.modalOptsJE);
  },

  'click .js-juegoEspecial-edit-accept'(e,instance){
    e.preventDefault();
    const parent=this.parent;
    let nombre=$('.js-nombre-edit-juegoEspecial').val();
    let data={$set:{nombre:nombre}};
    let idObj={_id:id}
    parent.updating(true);
    Meteor.call('updateJuegoEspecial',idObj,data,function(e,r){
      if(e){
        Materialize.toast('Hubo un error al actualizar', 2000, 'red')
      }
      else{
        Materialize.toast('Juego guardado exitosamente.', 2000, 'green')
        $('#editJuegoEspecial').closeModal(instance.modalOptsJE);
      }
    });
    parent.updating(false);
  },

  'submit .js-edit-juegoEspecial-form'(e,instance){
    e.preventDefault();
    const parent=this.parent;
    let nombre=$('.js-nombre-edit-juegoEspecial').val();
    let data={$set:{nombre:nombre}};
    let idObj={_id:id}
    parent.updating(true);
    Meteor.call('updateJuegoEspecial',idObj,data,function(e,r){
      if(e){
        Materialize.toast('Hubo un error al actualizar', 2000, 'red')
      }
      else{
        Materialize.toast('Juego guardado exitosamente.', 2000, 'green')
        $('#editJuegoEspecial').closeModal(instance.modalOptsJE);
      }
    });
    parent.updating(false);
  },

  //MODAL: AGREGAR EVENTO
  'click .js-agregar-evento-modal'(e,instance){
    e.preventDefault();
    $('#addEvento').openModal(instance.modalOptEvento);
    $('.js-nombre-add-evento').focus();
  },

  'click .js-evento-add-cancel'(e,instance){
    e.preventDefault();
    $('#addEvento').closeModal(instance.modalOptEvento);
  },

  'click .js-minus-score-addE'(e,instance){
    let a=instance.tempScore().valor;
    a-=1
    instance.tempScore({valor:a});
  },

  'click .js-add-score-addE'(e,instance){
    let a=instance.tempScore().valor;
    a+=1
    instance.tempScore({valor:a});
  },

  'change .js-imagen-agregada-evento'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada-evento').files;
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

  'change .js-checkbox-eventoN-addE'(e,instance){
    e.preventDefault()
    let newValue=document.querySelector('.js-checkbox-eventoN-addE').checked;
    if(newValue){
      let a=true
      instance.tempStatusCB(a);
    } else {
      let a=false
      instance.tempStatusCB(a);
    }
  },

  'change .js-checkbox-endTimeline-addE'(e,instance){
    e.preventDefault()
    let endTimelineStatus=document.querySelector('.js-checkbox-endTimeline-addE').checked
    if(endTimelineStatus){
      document.querySelector('.js-checkbox-eventoN-addE').checked=true;
      document.querySelector('.js-checkbox-eventoN-addE').disabled=true;
    } else {
      document.querySelector('.js-checkbox-eventoN-addE').checked=instance.tempStatusCB();
      document.querySelector('.js-checkbox-eventoN-addE').disabled=false;
    }
  },

  'click .js-evento-add-accept'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada-evento').files;
    let nombre=document.querySelector('.js-nombre-add-evento').value;
    let titulo=document.querySelector('.js-tituloPantalla-add-evento').value;
    let tipoEvento=document.querySelector('.js-checkbox-eventoN-addE').checked;
    let superEvento=document.querySelector('.js-checkbox-endTimeline-addE').checked;
    let anotacion=document.querySelector('.js-anotacion-addE').checked;
    let puntuacion=instance.tempScore().valor;
    let sportId=instance.sportId._id;
    let color=$('.proyecto-color-picker-add').asColorPicker('get').toHEX();
    let data={
      nombre:nombre,
      displayName:titulo,
      evento:tipoEvento,
      timeBreak:superEvento,
      anotacion:anotacion,
      puntuacion:puntuacion,
      eventColor:color,
      bloqueado:false,
      idDeporte:sportId,
    }
    if(nombre&&titulo&&sportId){
      Meteor.call('createNewEvent',data,function(error,result){
        if (error){
          Materialize.toast('Error de actualizacion de datos en servidor', 2000, 'red');
        }
        else{
			if (imageInput.length==1) {
				let eventId=result;
				S3.upload(
					{files: imageInput,path: eventId},
					(err, res) => {
						if (err) {
							Materialize.toast('Error al subir imagen al servidor', 2000, 'red');
						}
						else{
							let udData={
								$set:{
									imagen:res
								}
							}
							Meteor.call('updateEvent',{_id:eventId},udData,function(e,r){
								if(e){
									Materialize.toast('Error de actualizacion de imagen en servidor', 2000, 'color');
								}
								else{
									instance.verificador({_id:'fake'})
									Meteor.defer(function(){
										instance.verificador(instance.idDeporte())
									});
									$('#addEvento').closeModal(instance.modalOptEvento);
								}
							})
						}
					}
				);

			}
			Materialize.toast('Evento agregado con éxito', 2000, 'green');
        }
      });
    }
    else{
      Materialize.toast('Favor de llenar los campos', 2000, 'red')
  }
  },

  'submit .js-add-evento-form'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada-evento').files;
    let nombre=document.querySelector('.js-nombre-add-evento').value;
    let titulo=document.querySelector('.js-tituloPantalla-add-evento').value;
    let tipoEvento=document.querySelector('.js-checkbox-eventoN-addE').checked;
    let superEvento=document.querySelector('.js-checkbox-endTimeline-addE').checked;
    let anotacion=document.querySelector('.js-anotacion-addE').checked;
    let puntuacion=instance.tempScore().valor;
    let sportId=instance.sportId._id;
    let color=$('.proyecto-color-picker-add').asColorPicker('get').toHEX();
    let data={
      nombre:nombre,
      displayName:titulo,
      evento:tipoEvento,
      timeBreak:superEvento,
      anotacion:anotacion,
      puntuacion:puntuacion,
      eventColor:color,
      bloqueado:false,
      idDeporte:sportId,
    }
	if(nombre&&titulo&&sportId){
      Meteor.call('createNewEvent',data,function(error,result){
        if (error){
          Materialize.toast('Error de actualizacion de datos en servidor', 2000, 'red');
        }
        else{
			if (imageInput.length==1) {
				let eventId=result;
				S3.upload(
					{files: imageInput,path: eventId},
					(err, res) => {
						if (err) {
							Materialize.toast('Error al subir imagen al servidor', 2000, 'red');
						}
						else{
							let udData={
								$set:{
									imagen:res
								}
							}
							Meteor.call('updateEvent',{_id:eventId},udData,function(e,r){
								if(e){
									Materialize.toast('Error de actualizacion de imagen en servidor', 2000, 'color');
								}
								else{
									instance.verificador({_id:'fake'})
									Meteor.defer(function(){
										instance.verificador(instance.idDeporte())
									});
									$('#addEvento').closeModal(instance.modalOptEvento);
								}
							})
						}
					}
				);

			}
			Materialize.toast('Evento agregado con éxito', 2000, 'green');
        }
      });
    }
    else{
      Materialize.toast('Favor de llenar los campos', 2000, 'red')
    }
  },

  //MODAL: EDICION DE EVENTO
  'click .js-editar-evento-modal'(e,instance){
    e.preventDefault();
    instance.selectedEvento(this.self)
    let a=instance.selectedEvento();
    $(".proyecto-color-picker-edit").asColorPicker('set',a.eventColor);
    instance.tempScore({valor:this.self.puntuacion});
    instance.tempStatusCBedit(a.evento);
    $('#editEvento').openModal(instance.modalOptEventoEdit);
    $('.js-nombre-edit-evento').focus();
  },

  'click .js-evento-edit-cancel'(e,instance){
    e.preventDefault();
    document.querySelector('.js-edit-evento-form').reset();
    Materialize.updateTextFields();
    $('#editEvento').closeModal(instance.modalOptEventoEdit);
  },

  'click .js-minus-score-editE'(e,instance){
    let a=instance.tempScore().valor;
    a-=1
    instance.tempScore({valor:a});
  },

  'click .js-add-score-editE'(e,instance){
    let a=instance.tempScore().valor;
    a+=1
    instance.tempScore({valor:a});
  },

  'change .js-imagen-agregada-evento-edit'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada-evento-edit').files;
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

  'change .js-checkbox-eventoN-editE'(e,instance){
    e.preventDefault()
    let newValue=document.querySelector('.js-checkbox-eventoN-editE').checked;
    if(newValue){
      let a=true
      instance.tempStatusCBedit(a);
    } else {
      let a=false
      instance.tempStatusCBedit(a);
    }
  },

  'change .js-checkbox-endTimeline-editE'(e,instance){
    e.preventDefault()
    let endTimelineStatus=document.querySelector('.js-checkbox-endTimeline-editE').checked
    if(endTimelineStatus){
      document.querySelector('.js-checkbox-eventoN-editE').checked=true;
      document.querySelector('.js-checkbox-eventoN-editE').disabled=true;
    } else {
      document.querySelector('.js-checkbox-eventoN-editE').checked=instance.tempStatusCBedit();
      document.querySelector('.js-checkbox-eventoN-editE').disabled=false;
    }
  },

  'click .js-evento-edit-accept'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada-evento-edit').files;
    let nombre=document.querySelector('.js-nombre-edit-evento').value;
    let titulo=document.querySelector('.js-tituloPantalla-edit-evento').value;
    let tipoEvento=document.querySelector('.js-checkbox-eventoN-editE').checked;
    let superEvento=document.querySelector('.js-checkbox-endTimeline-editE').checked;
    let anotacion=document.querySelector('.js-anotacion-editE').checked;
    let puntuacion=instance.tempScore().valor;
    let sportId=instance.sportId._id;
    let color=$('.proyecto-color-picker-edit').asColorPicker('get').toHEX();
    let eventoId=instance.selectedEvento()._id;
    if(imageInput.length==1){
      S3.upload(
        {files: imageInput,path: eventoId},
        (err, res) => {
          if (err) {
            Materialize.toast('Error al subir imagen al servidor', 2000, 'red');
          }
          else{
            let data={
              $set:{
                nombre:nombre,
                displayName:titulo,
                evento:tipoEvento,
                timeBreak:superEvento,
                anotacion:anotacion,
                puntuacion:puntuacion,
                eventColor:color,
                bloqueado:false,
                idDeporte:sportId,
                imagen:res
              }
            }
            Meteor.call('updateEvent',{_id:eventoId},data,function(e,r){
              if(e){
                Materialize.toast('Error en actualizacion de servidor', 2000, 'color');
              }
              else{
                Materialize.toast('Evento actualizado con éxito', 2000, 'green');
                $('#editEvento').closeModal(instance.modalOptEventoEdit);
              }
            })
          }
        }
      );
    }
    else{
      let data={
        $set:{
          nombre:nombre,
          displayName:titulo,
          evento:tipoEvento,
          timeBreak:superEvento,
          anotacion:anotacion,
          puntuacion:puntuacion,
          eventColor:color,
          bloqueado:false,
          idDeporte:sportId,
        }
      }
      Meteor.call('updateEvent',{_id:eventoId},data,function(e,r){
        if(e){
          Materialize.toast('Error en actualizacion de servidor', 2000, 'color');
        }
        else{
          Materialize.toast('Evento actualizado con éxito', 2000, 'green');
          $('#editEvento').closeModal(instance.modalOptEventoEdit);
        }
      })
    }
  },

  'submit .js-edit-evento-form'(e,instance){
    e.preventDefault();
    let imageInput=document.querySelector('.js-imagen-agregada-evento-edit').files;
    let nombre=document.querySelector('.js-nombre-edit-evento').value;
    let titulo=document.querySelector('.js-tituloPantalla-edit-evento').value;
    let tipoEvento=document.querySelector('.js-checkbox-eventoN-editE').checked;
    let superEvento=document.querySelector('.js-checkbox-endTimeline-editE').checked;
    let anotacion=document.querySelector('.js-anotacion-editE').checked;
    let puntuacion=instance.tempScore().valor;
    let sportId=instance.sportId._id;
    let color=$('.proyecto-color-picker-edit').asColorPicker('get').toHEX();
    let eventoId=instance.selectedEvento()._id;
    if(imageInput.length==1){
      S3.upload(
        {files: imageInput,path: eventoId},
        (err, res) => {
          if (err) {
            Materialize.toast('Error al subir imagen al servidor', 2000, 'red');
          }
          else{
            let data={
              $set:{
                nombre:nombre,
                displayName:titulo,
                evento:tipoEvento,
                timeBreak:superEvento,
                anotacion:anotacion,
                puntuacion:puntuacion,
                eventColor:color,
                bloqueado:false,
                idDeporte:sportId,
                imagen:res
              }
            }
            Meteor.call('updateEvent',{_id:eventoId},data,function(e,r){
              if(e){
                Materialize.toast('Error en actualizacion de servidor', 2000, 'color');
              }
              else{
                Materialize.toast('Evento actualizado con éxito', 2000, 'green');
                $('#editEvento').closeModal(instance.modalOptEventoEdit);
              }
            })
          }
        }
      );
    }
    else{
      let data={
        $set:{
          nombre:nombre,
          displayName:titulo,
          evento:tipoEvento,
          timeBreak:superEvento,
          anotacion:anotacion,
          puntuacion:puntuacion,
          eventColor:color,
          bloqueado:false,
          idDeporte:sportId,
        }
      }
      Meteor.call('updateEvent',{_id:eventoId},data,function(e,r){
        if(e){
          Materialize.toast('Error en actualizacion de servidor', 2000, 'color');
        }
        else{
          Materialize.toast('Evento actualizado con éxito', 2000, 'green');
          $('#editEvento').closeModal(instance.modalOptEventoEdit);
        }
      })
    }
  },

  //MODAL: CONFIRMACIONES DE BLOQUEO

  //EVENTOS
  'click .js-block-evento'(e,instance){
    e.preventDefault();
    instance.selectedEvento(this.self)
    $('#bloquearEvento').openModal();
  },

  'click .js-evento-block-cancel'(e,instance){
    e.preventDefault();
    $('#bloquearEvento').closeModal();
  },

  'click .js-evento-block-accept'(e,instance){
    e.preventDefault();
    let status = instance.selectedEvento().bloqueado;
    let eventoId = {_id:instance.selectedEvento()._id};
    if (status){
      let change={$set:{bloqueado:false}};
      Meteor.call('updateEvent',eventoId,change);
      $('#bloquearEvento').closeModal();
    }
    else{
      let change={$set:{bloqueado:true}};
      Meteor.call('updateEvent',eventoId,change);
      $('#bloquearEvento').closeModal();
    }
  },

  'submit .js-bloquear-evento-form'(e,instance){
    e.preventDefault();
    let status = instance.selectedEvento().bloqueado;
    let eventoId = {_id:instance.selectedEvento()._id};
    if (status){
      let change={$set:{bloqueado:false}};
      Meteor.call('updateEvent',eventoId,change);
      $('#bloquearEvento').closeModal();
    }
    else{
      let change={$set:{bloqueado:true}};
      Meteor.call('updateEvent',eventoId,change);
      $('#bloquearEvento').closeModal();
    }
  },

  //JUEGOS ESPECIALES
  'click .js-block-JE'(e,instance){
    e.preventDefault();
    instance.selectedEvento(this.self)
    $('#bloquearJuegoEspecial').openModal();
  },

  'click .js-JE-block-cancel'(e,instance){
    e.preventDefault();
    $('#bloquearJuegoEspecial').closeModal();
  },

  'click .js-JE-block-accept'(e,instance){
    e.preventDefault();
    let status = instance.selectedEvento().bloqueado;
    let juegoEspecialId = {_id:instance.selectedEvento()._id};
    if (status){
      let change={$set:{bloqueado:false}};
      Meteor.call('updateJuegoEspecial',juegoEspecialId,change);
      $('#bloquearJuegoEspecial').closeModal();
    }
    else{
      let change={$set:{bloqueado:true}};
      Meteor.call('updateJuegoEspecial',juegoEspecialId,change);
      $('#bloquearJuegoEspecial').closeModal();
    }
  },

  'submit .js-bloquear-juegoEspecial-form'(e,instance){
    e.preventDefault();
    let status = instance.selectedEvento().bloqueado;
    let juegoEspecialId = {_id:instance.selectedEvento()._id};
    if (status){
      let change={$set:{bloqueado:false}};
      Meteor.call('updateJuegoEspecial',juegoEspecialId,change);
      $('#bloquearJuegoEspecial').closeModal();
    }
    else{
      let change={$set:{bloqueado:true}};
      Meteor.call('updateJuegoEspecial',juegoEspecialId,change);
      $('#bloquearJuegoEspecial').closeModal();
    }
  },

})

Template.modalAddEvento.onRendered(function(){
  const instance = this;
	let el = instance.find(".color-picker-container");
	$.asColorPicker.setDefaults({
		hideInput:true,
		mode:'complex'
	})
	$(".proyecto-color-picker-add").asColorPicker();
	el.querySelector('.asColorPicker-trigger > span').classList.add('z-depth-1')
})

Template.modalEditEvento.onRendered(function(){
  const instance = this;
	let el = instance.find(".color-picker-container");
	$.asColorPicker.setDefaults({
		hideInput:true,
		mode:'complex'
	})
	$(".proyecto-color-picker-edit").asColorPicker();
	el.querySelector('.asColorPicker-trigger > span').classList.add('z-depth-1')
})
