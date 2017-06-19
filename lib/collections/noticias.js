import Tabular from 'meteor/aldeed:tabular';
import { Schemas, TabularTables, Collections } from "./schema";

export const Noticias = Collections.Noticias = new Mongo.Collection("Noticias");

Schemas.noticias=new SimpleSchema({
  identificador: {
		type: Number,
		label: "ID de la noticia",
	},
  titulo: {
		type: String,
		label: "Titulo de la noticia",
	},
  fecha:{
    type: String,
		label: "Fecha de la noticia",
  },
  liga:{
    type: String,
		label: "Liga correspondiente de la noticia",
  },
  division:{
    type: String,
		label: "division correspondiente de la noticia",
  },
  equipo:{
    type: String,
		label: "Equipo correspondiente de la noticia",
  },
  texto:{
    type: String,
		label: "Texto de la noticia",
  },
  resumen:{
    type: String,
		label: "Resumen",
  },
  image:{
		type:Object,
		optional:true,
		label: 'File de imagen',
	},
			'image._id':{
				type:String
			},
			'image.file':{
				type:Object
			},
					'image.file.name':{
						type:String
					},
					'image.file.type':{
						type:String
					},
					'image.file.size':{
						type:Number
					},
					'image.file.original_name':{
						type:String
					},
			'image.loaded':{
				type:Number
			},
			'image.total':{
				type:Number
			},
			'image.percent_uploaded':{
				type:Number
			},
			'image.uploader':{
				type:String
			},
			'image.status':{
				type:String
			},
			'image.url':{
				type:String
			},
			'image.secure_url':{
				type:String
			},
			'image.relative_url':{
				type:String
			},
});

TabularTables.Noticias = new Tabular.Table({
	name: "Noticias",
	collection: Collections["Noticias"],
	columns: [
    {
			data: "identificador",
			title: "ID",
		},
		{
			data: "titulo",
			title: "Título",
      tmpl: Meteor.isClient&& Template.tabularLengthLimit,
      tmplContext(self){
        return {self}
      }
		},
    {
      data: "divisionName.nombre",
      title: "División",
    },
    {
      data: "equipoName.profile.name",
      title: "Equipo",
    },
    {
      data: "fecha",
      title: "Fecha",
      render(val,type,doc) {
        return moment(val).format("D-MMM-YYYY")
      },
    },
    {
      data: "fecha",
      title: "Hora",
      render(val,type,doc) {
        return moment(val).format("h:mm a")
      },
    },
    {
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-abrir-noticia",
						color: "color-detail-icon-text"
					},
				}
			},
		},
		{
			data: "_id",
			title: "Eliminar",
			tmpl: Meteor.isClient && Template.tabularDeleteButton2,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-eliminar-noticia-modal",
						color: "js-modal-noticias-tabular-edit"
					},
				}
			},
		},
	],
	responsive: true,
	autoWidth: false,
	extraFields: [
		"idDeporte",
	],
  joins:[
    {
      from:"Divisiones",
      localField:"division",
      foreignField:"_id",
      as:"divisionName",
      unwind: true,
    },
    {
      from:"users",
      localField:"equipo",
      foreignField:"_id",
      as:"equipoName",
      unwind: true,
    }
  ],
  selector(uId){
    let user = Meteor.users.findOne(uId)
    if (user.roles.indexOf('liga')!=-1) {
      return {liga:user.idLiga}
    }
    else {
      return {}
    }
  }
})
