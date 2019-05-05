import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.TiposDePago = new Mongo.Collection('TiposDePago')
Collections.Pagos = new Mongo.Collection('Pagos')
Collections.CortesDeCaja = new Mongo.Collection('CortesDeCaja')

if(Meteor.isServer){
	Collections.Pagos._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cpagos_idSucursal',
		unique: false,
		sparse: false
	})
	Collections.Pagos._collection._ensureIndex('idTipoDePago', {
		background: true,
		name: 'cpagos_idTipoDePago',
		unique: false,
		sparse: false
	})
	Collections.Pagos._collection._ensureIndex('idRemision', {
		background: true,
		name: 'cpagos_idRemision',
		unique: false,
		sparse: false
	})
	Collections.Pagos._collection._ensureIndex('idCorteDeCaja', {
		background: true,
		name: 'cpagos_idCorteDeCaja',
		unique: false,
		sparse: false
	})
	// Collections.Pagos.rawCollection().createIndex({
	// 	idSucursal		: 1,
	// 	idTipoDePago	: 1,
	// 	idRemision		: 1,
	// 	idCorteDeCaja	: 1
	// })
	Collections.CortesDeCaja._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cCortesDeCaja_idSucursal',
		unique: false,
		sparse: false
	})
	Collections.CortesDeCaja._collection._ensureIndex('idRemision', {
		background: true,
		name: 'cCortesDeCaja_idRemision',
		unique: false,
		sparse: false
	})
	// Collections.CortesDeCaja.rawCollection().createIndex({
	// 	idSucursal		: 1,
	// 	idRemision		: 1
	// })
}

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
		idCorteDeCaja: {
			type: String,
			optional: true
		}
	},
])

TabularTables.Pago = new Tabular.Table({
	name		: "Pago",
	collection	: Collections.Pagos,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data	: "sucursal.nombre",
			title	: "Sucursal",
		},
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
				from			: "Sucursales",
				localField		: "idSucursal",
				foreignField	: "_id",
				as				: "sucursal",
				unwind			: true,
			},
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
	joinNonReactive : true,
	joinNonSearch : true,
	// search:{
	// 	onEnterOnly: true
	// }
})

//Pagos Remision
TabularTables.PagosRemision = new Tabular.Table({
	name		: "PagosRemision",
	collection	: Collections.Pagos,
	responsive	: true,
	autoWidth	: false,
	columns		: [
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
		{
            data: "timbrar()",
            title: "Timbrar"
		},
		{
			data: "_id",
			title: "Eliminar",
			searchable: false,
			orderable: false,
			tmpl: Meteor.isClient && Template.tabularDeleteButton2,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-eliminar-pago",
						color: "js-modal-pago-tabular-delete"
					},
				}
			},
		},
	],
	extraFields	: ['facturado', 'archivosFactura', '_id'],
	joins		: [
		{
			from			: "TiposDePago",
			localField		: "idTipoDePago",
			foreignField	: "_id",
			as				: "tipoDePago",
			unwind			: true,
		}
	],
	selector (uId) {
		return {}
	},
	joinNonReactive : true,
	joinNonSearch : true,
	// search:{
	// 	onEnterOnly: true
	// }
})
Collections.Pagos.helpers({
	timbrar() {
		if(this.facturado){
			let data = {
				_id: this._id,
				selector1: this.archivosFactura.pdfPath,
				selector2: this.archivosFactura.xmlPath,
				selector3: 'js-cancelar-timbre-pago',
				color: 'proyecto-red-text'
			}
			return Blaze.toHTMLWithData(Template.tabularPagosButton2, data)
		}else{
			let data = {
				_id: this._id,
				selector: 'js-timbrar-pago',
				color: 'proyecto-red-text'
			}
			return Blaze.toHTMLWithData(Template.tabularApproveButton, data)
		}
    },
})
//CORTES DE CAJA
Schemas.CorteDeCaja = new SimpleSchema([
	schemaSetup,
	{
		total: {
			type: Number,
			decimal: true
		},
		desglosado: {
			type: [Object],
			blackbox: true
		},
		fecha: {
			type: String
		},
		idSucursal: {
			type: String
		},
        idRemisiones: {
            type: [String]
        }
	},
])

TabularTables.CorteDeCaja = new Tabular.Table({
	name		: "CorteDeCaja",
	collection	: Collections.CortesDeCaja,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data	: "sucursal.nombre",
			title	: "Sucursal",
		},
		{
			data	: "total",
			title	: "Total",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
			searchable: false
		},
		{
			data	: "_id",
			title	: "Desglose",
			tmpl: Meteor.isClient && Template.tabularRowsInColumn,
			tmplContext (self) {
				let lista = []
				for (x of self.desglosado) {
					lista.push(x.nombre + ': ' + numeral(x.cantidad).format('$0,0.00'))
				}
				return {data: {lista: lista}}
			},
			orderable: false,
			searchable: false
		},
		{
			data	: "fecha",
			title	: "Fecha",
		},
	],
	extraFields	: ["desglosado"],
	joins		: [
			{
				from			: "Sucursales",
				localField		: "idSucursal",
				foreignField	: "_id",
				as				: "sucursal",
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
