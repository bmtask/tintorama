import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.editarNoticia.onRendered(function () {
  const instance = this;

  $('.datepicker').pickadate({
    selectMonths: true, // Creates a dropdown to control month
    selectYears: 15 // Creates a dropdown of 15 years to control year
  })

  const input = document.querySelector('.datetimepicker');
	const picker = new MaterialDateTimePicker({
		container:$(instance.find(".datetimepicker-holder")).parent().parent().parent().parent()[0]
	})
		.on('submit', (val) => {
			input.value = val.format("YYYY-MM-DD HH:mm");
		});
	Meteor.defer(() => {
		input.addEventListener('click', () => picker.open() || picker.set(moment()));
	});
	instance.picker=picker;

  //Contenido del WYSIWYG:
  let toolbar = [
        ['style', ['style', 'bold', 'italic', 'underline', 'strikethrough', 'clear']],
        ['fonts', ['fontsize', 'fontname']],
        ['color', ['color']],
        ['undo', ['undo', 'redo']],
        ['misc', ['link', 'table', 'hr', 'codeview', 'fullscreen']],
        ['para', ['ul', 'ol', 'paragraph', 'leftButton', 'centerButton', 'rightButton', 'justifyButton', 'outdentButton', 'indentButton']],
        ['height', ['lineheight']],
    ];
  $(".js-editNoticia-input").each(function () {
    $(this).materialnote({
        toolbar: toolbar,
        height: 250,
        minHeight: 100,
        defaultBackColor: '#e0e0e0'
    })
  })
  //Fin del contenido del WYSIWYG

})

Template.editarNoticia.onCreated(function(){
  const instance = this
  instance.admin=new ReactiveField(false);
  if (Meteor.user().roles[0]=="admin") {
    instance.admin(true);
  }
  instance.img=new ReactiveField(false);
  instance.image=new ReactiveField(false);
  instance.noticiaActual=new ReactiveField();
  instance.deportes=new ReactiveField();
  instance.deporte=new ReactiveField();
  instance.ligas=new ReactiveField();
  instance.liga=new ReactiveField();
  instance.divisiones=new ReactiveField();
  instance.division=new ReactiveField();
  instance.equipos=new ReactiveField();
  instance.equipo=new ReactiveField();
  instance.removeImg=new ReactiveField(false);

  if(instance.admin()){
    instance.autorun(function(){
      let noticiasSub=instance.subscribe('simplePublish', "Noticias",{_id:FlowRouter.getParam('idNews')}),
          deportesSub=instance.subscribe('simplePublish', "Deportes",{}),
          ligasSub=instance.subscribe('simplePublish', "Ligas",{}),
          divisionesSub=instance.subscribe('simplePublish',"Divisiones",{}),
          equiposSub=instance.subscribe('simplePublish',"Users",{roles:["equipo"]})
      if(noticiasSub.ready()&&deportesSub.ready()&&ligasSub.ready()&&divisionesSub.ready()&&equiposSub.ready()){

        instance.noticiaActual(Collections.Noticias.findOne());
        let info=instance.noticiaActual();

        instance.liga(Collections.Ligas.findOne({_id:info.liga}));
        let idDep=instance.liga().idDeporte;
        instance.deporte(Collections.Deportes.findOne({_id:idDep}));
        instance.division(Collections.Divisiones.findOne({_id:info.division}));
        instance.equipo(Collections.Users.findOne({_id:info.equipo}));

        instance.deportes(Collections.Deportes.find());
        instance.ligas(Collections.Ligas.find({idDeporte:idDep}));
        instance.divisiones(Collections.Divisiones.find({idLiga:info.liga}));
        instance.equipos(Collections.Users.find({idDivision:info.division}));

        $('.js-editNoticia-input').code(info.texto);
        if(info.image){
          instance.image(true);
        }
        Meteor.defer(() => {
          document.querySelector('.js-deporte-editNews').value=instance.deporte()._id;
          document.querySelector('.js-liga-editNews').value=instance.liga()._id;
          document.querySelector('.js-division-editNews').value=instance.division()._id;
          document.querySelector('.js-equipo-editNews').value=instance.equipo()._id;
        })

      }
    });
  }

  else {
    instance.autorun(function(){
      let idNews={_id:FlowRouter.getParam('idNews')},
      noticiasSub=instance.subscribe('simplePublish','Noticias',idNews),
      idLiga={idLiga:Meteor.user().idLiga},
      divisionesSub=instance.subscribe('simplePublish',"Divisiones",idLiga),
      equiposSub=instance.subscribe('simplePublish',"Users",{roles:["equipo"]})
      if(noticiasSub.ready()&&divisionesSub.ready()&&equiposSub.ready()){

        instance.noticiaActual(Collections.Noticias.findOne());
        let info=instance.noticiaActual();
        instance.divisiones(Collections.Divisiones.find());
        instance.division(Collections.Divisiones.findOne({_id:info.division}));
        instance.equipo(Collections.Users.findOne({_id:info.equipo}));
        instance.equipos(Collections.Users.find({idDivision:info.division}).fetch());

        $('.js-editNoticia-input').code(info.texto);

        if(info.image){
          instance.image(true);
        }

        Meteor.defer(() => {
          document.querySelector('.js-division-editNews').value=instance.division()._id;
          document.querySelector('.js-equipo-editNews').value=instance.equipo()._id;
        })

      }
    });
  }



});

Template.editarNoticia.events({

  'change .js-imagen-agregada-editNews' (e, instance) {
    if (!e.currentTarget.files.length) {
			instance.img(false)
		} else {
			instance.img(true)
      instance.removeImg(false)
			Meteor.defer(() => {
				imageReader(e.currentTarget, instance.find('.js-imgPreview'))
			})
		}
  },

  'click .js-remove-image' (e,instance) {
    e.preventDefault();
    instance.img(false);
    instance.image(false);
    instance.removeImg(true);
  },

  'change .js-deporte-editNews'(e,instance){
    let idDep={idDeporte:document.querySelector('select.js-deporte-editNews').value};
    instance.ligas(Collections.Ligas.find(idDep).fetch());
    document.querySelector('select.js-liga-editNews').value="default";
    instance.divisiones(null);
    document.querySelector('select.js-division-editNews').value="default";
    instance.equipos(null);
    document.querySelector('select.js-equipo-editNews').value="default";
  },

  'change .js-liga-editNews'(e,instance){
    let idLiga=''
    if (instance.admin()){
      idLiga={idLiga:document.querySelector('select.js-liga-editNews').value};
    } else {
      idLiga={idLiga:Meteor.user().idLiga}
    }
    instance.divisiones(Collections.Divisiones.find(idLiga).fetch());
    document.querySelector('select.js-division-editNews').value="default";
    instance.equipos(null);
    document.querySelector('select.js-equipo-editNews').value="default";
  },

  'change .js-division-editNews'(e,instance){
    let idDiv={idDivision:document.querySelector('select.js-division-editNews').value};
    instance.equipos(Collections.Users.find(idDiv).fetch());
    document.querySelector('select.js-equipo-editNews').value="default";
  },

  'click .js-editar-noticia-cancel' (e, instance) {
    e.preventDefault()
    let nId=FlowRouter.getParam('idNews');
    FlowRouter.go('verNoticia', {idNews:nId});
  },

  'click .js-editar-noticia-accept' (e, instance) {
    e.preventDefault();
    let fecha = document.querySelector('.js-date-editNews').value,
        idLiga = Meteor.user().idLiga,
        liga="",
        division = document.querySelector('select.js-division-editNews').value,
        equipo = document.querySelector('select.js-equipo-editNews').value,
        titulo = document.querySelector('.js-title-editNews').value,
        image = document.querySelector('.js-imagen-agregada-editNews').files,
        texto = document.querySelector('.note-editable').innerHTML,
        nId=FlowRouter.getParam('idNews')
    if(instance.admin()){
      liga = document.querySelector('.js-liga-editNews').value
    } else {
      liga = idLiga;
    }
    if(fecha&&division&&equipo&&titulo&&texto) {
      if (image.length==1&&instance.removeImg()!=true) {
        if (instance.image()){
          S3.delete(instance.noticiaActual().image.relative_url,function(e,r){
            if(e){
              console.log(e)}
            else{
              instance.image(false);
            }
          });
        }
        S3.upload(
          {files: image,path: nId},
          (err, res) => {
            if (err) {
              Materialize.toast('Error al subir imagen al servidor', 3000, 'red');
            } else {
              let udData={
                $set:{
                  image:res,
                  titulo:titulo,
                  fecha:fecha,
                  liga:liga,
                  division:division,
                  equipo:equipo,
                  texto:texto,
                }
              }
              Meteor.call('updateNews',{_id:nId},udData,function(e,r){
                if(e){
                  Materialize.toast('Error de actualizacion de imagen en servidor', 3000, 'red');
                }
                else{
                  Materialize.toast('Noticia editada con éxito', 2000, 'green');
                  FlowRouter.go('verNoticia', {idNews:nId});
                }
              })
            }
          }
        );
      } else {
        if (instance.removeImg()&&instance.noticiaActual().image) {
          S3.delete(instance.noticiaActual().image.relative_url,function(e,r){
            if(e){
              console.log(e)}
            else{
              let removeData={$set:{image:null}};
              Meteor.call('updateNews',{_id:nId},removeData,function(er,re){
                if(er){
                  console.log(er)
                } else {
                  instance.image(false);
                }
              })
            }
          });
        }
        let udData={
          $set:{
            titulo:titulo,
            fecha:fecha,
            liga:liga,
            division:division,
            equipo:equipo,
            texto:texto,
          }
        }
        Meteor.call('updateNews',{_id:nId},udData,function(e,r){
          if(e){
            Materialize.toast('Error de actualizacion', 3000, 'red');
          }
          else{
            Materialize.toast('Noticia editada con éxito', 2000, 'green');
            FlowRouter.go('verNoticia', {idNews:nId});
          }
        })
      }
    } else {
      Materialize.toast('Favor de llenar todos los campos', 3000, 'red')
    }
  },

})
