import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.TiposDePago = new Mongo.Collection('TiposDePago')
Collections.Pagos = new Mongo.Collection('Pagos')
Collections.CortesDeCaja = new Mongo.Collection('CortesDeCaja')

//PAGOS
Schemas.Pago = new SimpleSchema([
	schemaSetup,
	{
		idTipoDePago: {
			type: String
		},
		cantidad: {
			type: Number,
			decimal: true
		},
		corteDeCaja: {
			type: Boolean
		},
		fecha: {
			type: String
		},
		idRemision: {
			type: String
		},
		idSucursal: {
			type: String
		},
		idUser: {
			type: String
		},
	},
])

TabularTables.Pago = new Tabular.Table({
	name		: "Pago",
	collection	: Collections.Pagos,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data	: "remision.folio",
			title	: "Remision",
		},
		{
			data	: "cantidad",
			title	: "Pago",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},
		{
			data	: "tipoDePago.nombre",
			title	: "Tipo de Pago",
		},
		{
			data	: "fecha",
			title	: "Fecha",
		},
	],
	extraFields	: [],
	joins		: [
			{
				from			: "TiposDePago",
				localField		: "idTipoDePago",
				foreignField	: "_id",
				as				: "tipoDePago",
				unwind			: true,
			},
			{
				from			: "Remisiones",
				localField		: "idRemision",
				foreignField	: "_id",
				as				: "remision",
				unwind			: true,
			},
	],
	selector (uId) {
		return {}
	},
})
//CORTES DE CAJA
Schemas.CorteDeCaja = new SimpleSchema([
	schemaSetup,
	{
		idTipoDePago: {
			type: String
		},
		cantidad: {
			type: Number,
			decimal: true
		},
		corteDeCaja: {
			type: Boolean
		},
		fecha: {
			type: String
		},
		idRemision: {
			type: String
		},
		idSucursal: {
			type: String
		},
		idUser: {
			type: String
		},
	},
])
