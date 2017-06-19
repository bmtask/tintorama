import {
	Collections
} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.crearNoticia.onRendered(function() {
	const instance = this;

	$('.datepicker').pickadate({
		selectMonths: true, // Creates a dropdown to control month
		selectYears: 15 // Creates a dropdown of 15 years to control year
	})

	const input = document.querySelector('.datetimepicker');
	const picker = new MaterialDateTimePicker({
			container: $(instance.find(".datetimepicker-holder")).parent().parent().parent().parent()[0]
		})
		.on('submit', (val) => {
			input.value = val.format("YYYY-MM-DD HH:mm");
		});
	Meteor.defer(() => {
		input.addEventListener('click', () => picker.open() || picker.set(moment()));
	});
	instance.picker = picker;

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
	$(".js-noticia-input").each(function() {
		$(this).materialnote({
			toolbar: toolbar,
			height: 250,
			minHeight: 100,
			defaultBackColor: '#e0e0e0'
		})
	})
	//Fin del contenido del WYSIWYG

})

Template.crearNoticia.onCreated(function() {
	const instance = this
	instance.admin = new ReactiveField(false);
	if (Meteor.user().roles[0] == "admin") {
		instance.admin(true);
	}
	instance.img = new ReactiveField();
	instance.noticias = new ReactiveField();
	instance.deportes = new ReactiveField();
	instance.ligas = new ReactiveField();
	instance.divisiones = new ReactiveField();
	instance.equipos = new ReactiveField();
	instance.identificador = new ReactiveField();
	if (instance.admin()) {

		instance.autorun(function() {
			let noticiasSub = instance.subscribe('simplePublish', "Noticias", {}),
				deportesSub = instance.subscribe('simplePublish', "Deportes", {}),
				ligasSub = instance.subscribe('simplePublish', "Ligas", {}),
				divisionesSub = instance.subscribe('simplePublish', "Divisiones", {}),
				equiposSub = instance.subscribe('simplePublish', "Users", {
					roles: ["equipo"]
				})
			if (noticiasSub.ready() && deportesSub.ready() && ligasSub.ready() && divisionesSub.ready() && equiposSub.ready()) {
				instance.noticias(Collections.Noticias.find({}, {
					sort: {
						createdAt: -1
					}
				}, {
					limit: 1
				}).fetch());
				if (instance.noticias().length) {
					let a = instance.noticias();
					instance.identificador(a[0].identificador + 1);
				} else {
					instance.identificador(1);
				}
				instance.deportes(Collections.Deportes.find());
			}
		});
	} else {
		instance.autorun(function() {
			let data = {
					idLiga: Meteor.user().idLiga
				},
				noticiasSub = instance.subscribe('simplePublish', "Noticias"),
				divisionesSub = instance.subscribe('simplePublish', "Divisiones", data),
				equiposSub = instance.subscribe('simplePublish', "Users", {
					roles: ["equipo"]
				})
			if (noticiasSub.ready() && divisionesSub.ready() && equiposSub.ready()) {
				instance.noticias(Collections.Noticias.find({}, {
					sort: {
						createdAt: -1
					}
				}, {
					limit: 1
				}).fetch());
				if (instance.noticias().length) {
					let a = instance.noticias();
					instance.identificador(a[0].identificador + 1);
				} else {
					instance.identificador(1);
				};
				instance.divisiones(Collections.Divisiones.find());
			}
		});
	}

})

//EVENTS
Template.crearNoticia.events({

	'change .js-imagen-agregada-createNews' (e, instance) {
		if (!e.currentTarget.files.length) {
			instance.img(false)
		} else {
			instance.img(true)
			Meteor.defer(() => {
				imageReader(e.currentTarget, instance.find('.js-imgPreview'))
			})
		}
	},

	'click .js-crear-noticia-cancel' (e, instance) {
		e.preventDefault();
		FlowRouter.go('noticias');
	},

	'change .js-deporte-createNews' (e, instance) {
		let idDep = {
			idDeporte: document.querySelector('select.js-deporte-createNews').value
		};
		instance.ligas(Collections.Ligas.find(idDep).fetch());
		document.querySelector('select.js-liga-createNews').value = "default";
		instance.divisiones(null);
		document.querySelector('select.js-division-createNews').value = "default";
		instance.equipos(null);
		document.querySelector('select.js-equipo-createNews').value = "default";
	},

	'change .js-liga-createNews' (e, instance) {
		let idLiga = ''
		if (instance.admin()) {
			idLiga = {
				idLiga: document.querySelector('select.js-liga-createNews').value
			};
		} else {
			idLiga = {
				idLiga: Meteor.user().idLiga
			}
		}
		instance.divisiones(Collections.Divisiones.find(idLiga).fetch());
		document.querySelector('select.js-division-createNews').value = "default";
		instance.equipos(null);
		document.querySelector('select.js-equipo-createNews').value = "default";
	},

	'change .js-division-createNews' (e, instance) {
		let idDiv = {
			idDivision: document.querySelector('select.js-division-createNews').value
		};
		instance.equipos(Collections.Users.find(idDiv).fetch());
		document.querySelector('select.js-equipo-createNews').value = "default";
	},

	'click .js-crear-noticia-accept' (e, instance) {
		e.preventDefault()
		let idLiga = Meteor.user().idLiga,
			fecha = document.querySelector('.js-date-createNews').value,
			division = document.querySelector('select.js-division-createNews').value,
			equipo = document.querySelector('select.js-equipo-createNews').value,
			titulo = document.querySelector('.js-title-createNews').value,
			image = document.querySelector('.js-imagen-agregada-createNews').files,
			texto = document.querySelector('.note-editable').innerHTML,
			liga = "",
			resumen = document.querySelector('.note-editable').innerText.substring(0, 50)
		// document.querySelector('.note-editable').querySelectorAll('p, span').forEach((e, i) => {
		// 	if (e.innerText.length > 0 && !resumen) {
		// 		resumen += e.innerText
		// 	}
		// })
		if (instance.admin()) {
			liga = document.querySelector('.js-liga-createNews').value
		} else {
			liga = idLiga;
		}
		let data = {
			identificador: instance.identificador(),
			titulo: titulo,
			fecha: fecha,
			liga: liga,
			division: division,
			equipo: equipo,
			texto: texto,
			resumen
		}
		if (fecha && liga && division && titulo && texto && resumen) {
			Meteor.call('createNews', data, function(error, result) {
				if (error) {
					Materialize.toast('Error al crear noticia', 3000, 'red')
				} else if (image.length == 1) {
					let newsId = result;
					S3.upload({
							files: image,
							path: newsId
						},
						(err, res) => {
							if (err) {
								Materialize.toast('Error al subir imagen al servidor', 3000, 'red');
							} else {
								let udData = {
									$set: {
										image: res
									}
								}
								Meteor.call('updateNews', {
									_id: newsId
								}, udData, function(e, r) {
									if (e) {
										Materialize.toast('Error de actualizacion de imagen en servidor', 3000, 'color');
									} else {
										Materialize.toast('Noticia creada con éxito', 2000, 'green');
										FlowRouter.go('noticias');
									}
								})
							}
						}
					);
				} else {
					Materialize.toast('Noticia creada con éxito', 2000, 'green');
					FlowRouter.go('noticias');
				}
			});
		} else {
			Materialize.toast('Favor de llenar todos los campos requeridos', 3000, 'red')
		}
	},

})
