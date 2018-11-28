import Tabular from 'meteor/aldeed:tabular';
import { Schemas, TabularTables, Collections } from "./schema";

Collections.JuegosEspeciales = new Mongo.Collection("juegosEspeciales");

Schemas.juegoEspecial= new SimpleSchema({
	nombre: {
		type: String,
		label: "Nombre de evento",
	},
	bloqueado:{
		type:Boolean,
		label:'¿Evento bloqueado?'
	},
	idDeporte:{
		type:String,
		label:'Id del deporte al que pertenece',
	},
});

TabularTables.juegosEspeciales = new Tabular.Table({
  name: "juegosEspeciales",
  collection: Collections.JuegosEspeciales,
  columns: [
    {data: "nombre", title:"Nombre"},
		{
				data: "this",
				title: "Bloquear",
				tmpl: Meteor.isClient && Template.tabularBlockFunction,
				tmplContext (self) {
					let data={}
					//console.log(this.bloqueado)
					if (!self.bloqueado){
						data.icon='fa-unlock-alt'
						data.selector = "js-block-JE"
						data.color = "proyecto-nohabilitado-text"
					}else {
						data.icon='fa-lock'
						data.selector = "js-block-JE",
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
						selector: "js-editar-juego",
					}
					return {
						self,
						data
					}
				},
			},

  ],
	extraFields:['bloqueado'],
	responsive:true,
	autoWidth:false,
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})
