import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.FacturasGlobales = new Mongo.Collection('FacturasGlobales')

if(Meteor.isServer){
	Collections.FacturasGlobales._collection._ensureIndex('idCliente', {
		background: true,
		name: 'cFacturasGlobales_idCliente',
		unique: false,
		sparse: false
	})
	Collections.FacturasGlobales._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cFacturasGlobales_idSucursal',
		unique: false,
		sparse: false
	})
	// Collections.FacturasGlobales.rawCollection().createIndex({
	// 	idCliente	: 1,
	// 	idSucursal	: 1
	// })
}

Schemas.FacturasGlobales = new SimpleSchema([
	schemaSetup,
	{
		folio: {
			type: String,
		},
		fechaEntrega: {
			type: String,
		},
		idCliente: {
			type: String,
		},
		idSucursal: {
			type: String,
		},
		estado: {
			type: Number,
		},
		cantidad: {
			type: Number,
		},
		concepto: {
			type: String,
		},
		facturado: {
			type: Boolean,
		},
		archivosFactura: {
			type: Object,
			optional: true
		},
			'archivosFactura.fechaEmision' : {
				// type: Date
				type: String
			},
			'archivosFactura.folioFactura' : {
				type: String
			},
			'archivosFactura.pdfPath' : {
				type: String
			},
			'archivosFactura.xmlPath' : {
				type: String
			},
			'archivosFactura.facturaId' : {
				type: String
			},
			'archivosFactura.rfc' : {
				type: String
			},
			'archivosFactura.nombre' : {
				type: String
			},
			'archivosFactura.calle' : {
				type: String,
        optional: true
			},
			'archivosFactura.numeroExterior' : {
				type: String,
        optional: true
			},
			'archivosFactura.numeroInterior' : {
				type: String,
        optional: true
			},
			'archivosFactura.colonia' : {
				type: String,
        optional: true
			},
			'archivosFactura.municipio' : {
				type: String,
        optional: true
			},
			'archivosFactura.estado' : {
				type: String,
        optional: true
			},
			'archivosFactura.pais' : {
				type: String,
        optional: true
			},
			'archivosFactura.codigoPostal' : {
				type: String,
        optional: true
			},
			'archivosFactura.correo' : {
				type: String
			},
	},
]);

TabularTables.FacturasGlobales = new Tabular.Table({
	name		: "FacturasGlobales",
	collection	: Collections.FacturasGlobales,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "createdAt",
			title: "Fecha Creación",
      orderable: true,
      render (val, type, doc) {
				return moment(val).format('YYYY/MM/DD')
			},
		},
		{
			data: "sucursal.nombre",
			title: "Sucursal",
      orderable: false,
		},
		{
			data: "cantidad",
			title: "Cant a Facturar",
      orderable: false,
		},
		{
			data: "concepto",
			title: "Concepto",
			orderable: false,
		},
		{
			data: "_id",
			title: "Ver Detalle",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				return {
					self,
					data: {
						iconType: true,
						selector: "js-detalle-facturaG color-edit-icon-text",
						icon: "border_color",
					}
				}
			},
			orderable: false,
			searchable: false,
		},
	],
	extraFields	: [],
	joins		: [
    {
      from			: "Sucursales",
			localField		: "idSucursal",
			foreignField	: "_id",
			as				: "sucursal",
			unwind			: true,
    }
  ],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[0, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : true,
	// search:{
	// 	onEnterOnly: true
	// }
})
