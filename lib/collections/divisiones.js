import Tabular from 'meteor/aldeed:tabular';
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema";

Collections.Divisiones = new Mongo.Collection('Divisiones')

Schemas.Division = new SimpleSchema([
	schemaSetup,
	{
		idLiga: {
			type: String,
			autoform: {
				hidden: true,
				label: false,
			}
		},
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Nombre",
				}
			}
		},
		imagen: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "imageProyecto",
					btnTitle: "Adjuntar Imagen",
					border: true,
				}
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormInsertDivision: transformHook(autoFormImageHook('Divisiones', 'Division'), ['method', 'method-update'], function (method, doc) {
			switch (method) {
				case 'method':
					doc.idLiga = FlowRouter.getParam('id')
					return doc
				break;
				case 'method-update':
					doc.$set.idLiga = FlowRouter.getParam('id')
					return doc
				break;
			}
		}),
	})
}
