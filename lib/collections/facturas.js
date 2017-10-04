import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.Facturas = new Mongo.Collection('Facturas')

Schemas.Factura = new SimpleSchema([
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
				type: Date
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
				type: String
			},
			'archivosFactura.numeroExterior' : {
				type: String
			},
			'archivosFactura.numeroInterior' : {
				type: String
			},
			'archivosFactura.colonia' : {
				type: String
			},
			'archivosFactura.municipio' : {
				type: String
			},
			'archivosFactura.estado' : {
				type: String
			},
			'archivosFactura.pais' : {
				type: String
			},
			'archivosFactura.codigoPostal' : {
				type: String
			},
			'archivosFactura.correo' : {
				type: String
			},
	},
])
