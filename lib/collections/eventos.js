import Tabular from 'meteor/aldeed:tabular';
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema";

Collections.Eventos = new Mongo.Collection('Eventos');

Schemas.evento= new SimpleSchema({
	nombre: {
		type: String,
		label: "Nombre de evento",
	},
	displayName: {
		type: String,
		label: "Titulo en pantalla",
	},
	evento:{
		type:Boolean,
		label:'Tipo de evento',
	},
	timeBreak:{
		type:Boolean,
		label:'Evento para delimitacion de fin de periodos',
	},
	anotacion:{
		type:Boolean,
		label:'¿Es anotacion?',
	},
	puntuacion:{
		type:Number,
		label:'Valor de anotacion',
	},
	eventColor:{
		type:String,
		label:'Hexadecimal del color del evento',
	},
	bloqueado:{
		type:Boolean,
		label:'¿Evento bloqueado?'
	},
	idDeporte:{
		type:String,
		label:'Id del deporte al que pertenece',
	},
	imagen: {
		type:Object,
		optional:true,
		label: 'File de imagen',
		blackbox: true,
	},
});

TabularTables.eventos = new Tabular.Table({
	name: "eventos",
	collection: Collections.Eventos,
	columns: [
		{
			data: "nombre",
			title:"Nombre Identificador"
		},
		{
			data:"displayName",
			title: "Título en pantalla"
		},
		{
			data: "this",
			title: "Icono",
			tmpl: Meteor.isClient && Template.tabularImagenes,
			tmplContext (self) {
				let data={}
				if (self.imagen){
					data.img=self.imagen.secure_url
				}
				return {
					self,
					data
				}
			},
		},
		{
			data:"puntuacion",
			title:"Puntuación"
		},
		{
			data: "this",
			title: "Bloquear",
			tmpl: Meteor.isClient && Template.tabularBlockFunction,
			tmplContext (self) {
				let data={}
				if (!self.bloqueado){
					data.icon='fa-unlock-alt'
					data.selector = "js-block-evento"
					data.color = "proyecto-nohabilitado-text"
				}else {
					data.icon='fa-lock'
					data.selector = "js-block-evento",
					data.color = "proyecto-habilitado-text"
				}
				return {
					self,
					data
				}
			},
		},
		{
			data: "this",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularEditButton,
			tmplContext (self) {
				let data = {
					color: 'color-tab-highlight-text',
					selector: "js-editar-evento-modal",
				}
				return {
					self,
					data
				}
			},
		},
	],
	extraFields:['bloqueado', 'imagen','anotacion','evento','_id','eventColor'],
	responsive:true,
	autoWidth:false,
})
