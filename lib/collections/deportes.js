import Tabular from 'meteor/aldeed:tabular';
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema";

Collections.Deportes = new Mongo.Collection("Deportes");

Schemas.deportes=new SimpleSchema({
  nombre: {
		type: String,
		label: "Nombre de evento",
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
