import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.Facturas = new Mongo.Collection('Facturas')

if(Meteor.isServer){
	Collections.Facturas._collection._ensureIndex('idCliente', {
		background: true,
		name: 'cFacturas_idCliente',
		unique: false,
		sparse: false
	})
	Collections.Facturas._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cFacturas_idSucursal',
		unique: false,
		sparse: false
	})
	// Collections.Facturas.rawCollection().createIndex({
	// 	idCliente	: 1,
	// 	idSucursal	: 1
	// })
}

Schemas.Factura = new SimpleSchema([
	schemaSetup,
	{
		folio: {
			type: String,
		},
		fechaEntrega: {
			type: String,
			optional: true,
		},
		idCliente: {
			type: String,
			optional: true,
		},
		idSucursal: {
			type: String,
		},
		estado: {
			type: Number,
			optional: true,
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
				type: Date
				// type: String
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
				type: String,
				optional: true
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
])
