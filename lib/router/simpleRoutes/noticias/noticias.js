import { privateRoutes } from "../../router"

privateRoutes.route("/noticias", {
    name: "noticias",
    sideNavTitle: "Noticias",
    iconType: false,
    icon: "newspaper-o",
    eventClass: "noticias",
    params: {
  		idLiga: {
  			collection	: "Users",
  			query		: "userId",
  			field		: "idLiga",
  		},
  	},
    triggersEnter: [
        (context, redirect, stop) => {}
    ],

    crearNoticia: function (e, instance) {
  		e.preventDefault()
  		FlowRouter.go('crearNoticia');;
  	},

    eliminarNoticia: function (e, instance){
      let data={_id:instance.dataContext()._id};
      Meteor.call('deleteNews',data,function(e,r){
        if (e){
          Materialize.toast('Error al eliminar noticia', 3000, 'red')
        } else {
          Materialize.toast('Noticia eliminada exitosamente', 2000, 'green')
          $('.js-modal-eliminar-noticia').closeModal();
        }
      });
    },

    closeDeleteModal: function (e, instance) {
      $('.js-modal-eliminar-noticia').closeModal();
    },

    verNoticia: function (e, instance) {
      let nId=this.self._id;
      FlowRouter.go('verNoticia', {idNews:nId});
    },

    action (routeParams, routeQuery) {
        BlazeLayout.render('homeLayout', {
            nav         : 'homeUser',
            content     : 'simpleListLayout',
            sideNav     : 'homeUserSideNav',
            contentData : {
                options: {
                    titleOptions: {
                        template    : "simpleListTitle",
                        title       : "NOTICIAS",
                    },
                    content: {
                            contentType : "table",
                            collection  : "Noticias",
                            contentOptions: {
                                table           : "Noticias",
                                id              : "NoticiasList",
                                selector        : {},
                                tabularOptions	: {
                                  addBtn: "js-tabular-add-noticia",
                                  events: [
                                    {
                                      selector	: "js-tabular-add-noticia",
                                      name	: "crearNoticia",
                                    },
                                    {
                                      selector	: "js-abrir-noticia",
                                      name	: "verNoticia",
                                    },
                                    {
                                      selector	: "js-eliminar-noticia-modal",
                                      modal		: "js-modal-eliminar-noticia",
                                      edit		: false,
                                      name	: "eliminarNoticia",
                                    },
                                  ],
                                },
                            },
                            subscribes			: [
                							{
                								name		: "subDeportes",
                								collection	: "Deportes",
                								query		: {},
                								projection	: {},
                							},
    						             ],
                            modalOptions: [
                                {
                                    selector            : "js-modal-eliminar-noticia",
                                    columnType          : "single",
                                    titulo              : "Eliminar Noticia",
                                    // editTitulo          : "Editar Liga",
                                    textContent          : "¿Realmente deseas eliminar esta noticia?",
                                    cancelarSelector    : "js-modal-tabular-cancelar",
                                    cancelarEvent       : "closeDeleteModal",
                                    aceptarSelector     : "js-modal-tabular-aceptar",
                                    aceptarEvent        : "eliminarNoticia",
                                    openOptions         : "",
                                    closeOptions        : "",
                                    // autoForm            : {
                                    //     schema              : "Liga",
                                    //     schemaUpdate        : "Liga",
                                    //     id                  : "autoFormInsertLiga",
                                    //     collection          : "Ligas",
                                    //     method              : "autoFormInsert",
                                    //     methodUpdate        : "autoFormUpdate",
                                    //     omitFields          : "",
                                    //     omitFieldsUpdate    : ["cosa"],
                                    //     reset               : false,
                                    //     submitClass         : "js-nueva-liga-submit-tabular",
                                    //     fields              : [
                                    //         "idDeporte",
                                    //         "nombre",
                                    //         "contacto",
                                    //         "telefono",
                                    //         "imagen",
                                    //     ],
                                    // },
                                },
                                // {
                                //     selector            : "js-modal-custom-event",
                                //     columnType          : "single",
                                //     titulo              : "Test Tabular Custom",
                                //     textContent         : "¿Deseas hacer algo?",
                                //     cancelarSelector    : "js-modal-tabular-cancelar-custom",
                                //     cancelarEvent       : "modalCancelarEvent",
                                //     aceptarSelector     : "js-modal-tabular-aceptar-custom",
                                //     aceptarEvent        : "modalAceptarEvent",
                                //     openOptions         : "",
                                //     closeOptions        : `({
                                //         complete: function () {
                                //             console.log('this')
                                //         }
                                //     })`,
                                // },
                            ],
                        },
                    },
                }
        })
        let title = "DAM"
        DocHead.setTitle(title)
    },
    subscriptions (routeParams, routeQuery) {},
  	triggersExit: [
  		(context, redirect) => {
  			BlazeLayout.reset()
  		}
  	]
})
