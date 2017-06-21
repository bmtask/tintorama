import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, autoFormHook, autoFormImageHook, transformHook } from "./schema"

Collections.Clientes = new Mongo.Collection('Clientes')

Schemas.Cliente = new SimpleSchema([
	schemaSetup,
	{
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Ingresar Nombre",
				}
			}
		}
	},
])

TabularTables.Clientes = new Tabular.Table({
	name		: "Clientes",
	collection	: Collections.Clientes,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "nombre",
			title: "Nombre",
			render (val, type, doc) {
				return `${val} ${doc.apellido}`
			},
		},
	],
	extraFields	: [],
	joins		: [],
	selector (uId) {
		return {}
	},
})
