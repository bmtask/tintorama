import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook } from "./schema"

Collections.Remisiones = new Mongo.Collection('Remisiones')
Collections.PrendasRemision = new Mongo.Collection('PrendasRemision')

if(Meteor.isServer){
	Collections.Remisiones._collection._ensureIndex('idCliente', {
		background: true,
		name: 'cRemisiones_idCliente',
		unique: false,
		sparse: false
	})
	Collections.Remisiones._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cRemisiones_idSucursal',
		unique: false,
		sparse: false
	})
	Collections.Remisiones._collection._ensureIndex('idEtiqueta', {
		background: true,
		name: 'cRemisiones_idEtiqueta',
		unique: false,
		sparse: false
	})
	// Collections.Remisiones.rawCollection().createIndex({
	// 	idCliente	: 1,
	// 	idSucursal	: 1,
	// 	idEtiqueta	: 1
	// })
	Collections.PrendasRemision._collection._ensureIndex('idServicio', {
		background: true,
		name: 'cPrendasRemision_idServicio',
		unique: false,
		sparse: false
	})
	Collections.PrendasRemision._collection._ensureIndex('idRemision', {
		background: true,
		name: 'cPrendasRemision_idRemision',
		unique: false,
		sparse: false
	})
	Collections.PrendasRemision._collection._ensureIndex('idPrenda', {
		background: true,
		name: 'cPrendasRemision_idPrenda',
		unique: false,
		sparse: false
	})
	Collections.PrendasRemision._collection._ensureIndex('idPrendaSucursal', {
		background: true,
		name: 'cPrendasRemision_idPrendaSucursal',
		unique: false,
		sparse: false
	})
	Collections.PrendasRemision._collection._ensureIndex('idServicioSucursal', {
		background: true,
		name: 'cPrendasRemision_idServicioSucursal',
		unique: false,
		sparse: false
	})
	// Collections.PrendasRemision.rawCollection().createIndex({
	// 	idRemision			: 1,
	// 	idPrenda			: 1,
	// 	idPrendaSucursal	: 1,
	// 	idServicio			: 1,
	// 	idServicioSucursal	: 1
	// })
}

//REMISIONES
Schemas.Remision = new SimpleSchema([
	schemaSetup,
	{
		idCliente: {
			type: String,
		},
		idSucursal: {
			type: String,
		},
		numPrendas: {
			type: Number,
		},
		fechaEntrega: {
			type: String,
		},
		fechaCreacion: {
			type: String,
			optional: true,
		},
		fechaEntregada: {
			type: String,
			optional: true,
		},
		fechaPagado: {
			type: String,
			optional: true,
		},
		total: {
			type: Number,
			decimal: true,
		},
		adeudo: {
			type: Number,
			min: 0,
			decimal: true,
		},
		subtotal: {
			type: Number,
			min: 0,
			decimal: true,
		},
		cargo: {
			type: Number,
			min: 0,
			decimal: true,
		},
		redondeo: {
			type: Number,
			// min: 0,
			decimal: true,
			optional: true
		},
		descuento: {
			type: Number,
			min: 0,
			decimal: true,
		},
		idEtiqueta: {
			type: String,
			optional: true,
		},
		numeroConsecutivo: {
			type: String,
			optional: true,
		},
		folio: {
			type: String,
			optional: true,
		},
		entregado: {
			type: Boolean,
			optional: true,
			// true -> Entregado
			// false -> No entregado
		},
		impreso: {
			type: Boolean,
			optional: true,
			// true -> Ya fue impreso al menos una vez.
			// false -> No se ha impreso.
		},
		estado: {
			type: Number,
			min: 0,
			max: 2,
			// 0 -> Remision pendiente
			// 1 -> Remision terminada... no pagada
			// 2 -> Remision pagada
		},
	},
])

TabularTables.RemisionPendiente = new Tabular.Table({
	name		: "RemisionPendiente",
	collection	: Collections.Remisiones,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "folio",
			title: "Folio",
		},
		{
			data: "numeroConsecutivo",
			title: "Consecutivo",
			orderable: false,
		},
		{
			data: "etiqueta.color",
			title: "Color",
			orderable: false,
		},
		{
			data: "cliente",
			title: "Nombre",
			render (val, type, doc) {
				return `${val.nombre} ${val.apellido}`
			},
			orderable: false,
		},
		{
			data: "fechaCreacion",
			title: "Fecha de Remision",
		},
		{
			data: "fechaEntrega",
			title: "Fecha de Entrega",
		},
		{
			data: "adeudo",
			title: "Adeudo",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},
		{
			data: "entregado",
			title: "Entregado",
			render (val, type, doc) {
				return val ? "Si" : "No"
			}
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-remision",
						color: "color-detail-icon-text"
					},
				}
			},
		},
		{
			data: "cliente.apellido",
			title: "apellido",
			orderable: false,
			visible: false,
		},
		{
			data: "cliente.nombre",
			title: "nombre",
			orderable: false,
			visible: false,
			searchable: true,
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Clientes",
			localField		: "idCliente",
			foreignField	: "_id",
			as				: "cliente",
			unwind			: true,
		},
		{
			from			: "Etiquetas",
			localField		: "idEtiqueta",
			foreignField	: "_id",
			as				: "etiqueta",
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
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.RemisionHistorial = new Tabular.Table({
	name		: "RemisionHistorial",
	collection	: Collections.Remisiones,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "folio",
			title: "Folio",
		},
		{
			data: "numeroConsecutivo",
			title: "Consecutivo",
			orderable: false,
		},
		{
			data: "etiqueta.color",
			title: "Color",
			orderable: false,
		},
		{
			data: "cliente",
			title: "Nombre",
			render (val, type, doc) {
				return `${val.nombre} ${val.apellido}`
			},
			orderable: false,
		},
		{
			data: "fechaCreacion",
			title: "Fecha de Remision",
		},
		{
			data: "fechaEntrega",
			title: "Fecha de Entrega",
		},
		{
			data: "total",
			title: "Total",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-remision",
						color: "color-detail-icon-text"
					},
				}
			},
		},
		{
			data: "cliente.apellido",
			title: "apellido",
			orderable: false,
			visible: false,
		},
		{
			data: "cliente.nombre",
			title: "apellido",
			orderable: false,
			visible: false,
			searchable: true,
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Clientes",
			localField		: "idCliente",
			foreignField	: "_id",
			as				: "cliente",
			unwind			: true,
		},
		{
			from			: "Etiquetas",
			localField		: "idEtiqueta",
			foreignField	: "_id",
			as				: "etiqueta",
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
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.RemisionClienteP = new Tabular.Table({
	name		: "RemisionClienteP",
	collection	: Collections.Remisiones,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "folio",
			title: "Folio",
		},
		{
			data: "numeroConsecutivo",
			title: "Consecutivo",
			orderable: false,
		},
		{
			data: "etiqueta.color",
			title: "Color",
			orderable: false,
		},
		{
			data: "fechaCreacion",
			title: "Fecha de Remision",
		},
		{
			data: "fechaEntrega",
			title: "Fecha de Entrega",
		},
		{
			data: "fechaEntregada",
			title: "Fecha de Entrega Real",
			render (val, type, doc) {
				if(val){
					return moment(val).format('Y-MM-D')
				}
				return ''
			},
		},
		{
			data: "fechaPagado",
			title: "Fecha de Pago",
			render (val, type, doc) {
				if(val){
					return moment(val).format('Y-MM-D')
				}
				return ''
			},
		},
		{
			data: "total",
			title: "Total",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},
		{
			data: "adeudo",
			title: "Adeudo",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},

		{
			data: "entregado",
			title: "Entregado",
			render (val, type, doc) {
				return val ? "Si" : "No"
			}
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-remision",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Etiquetas",
			localField		: "idEtiqueta",
			foreignField	: "_id",
			as				: "etiqueta",
			unwind			: true,
		},
	],
	selector (uId) {
		return {
			
		}
	},
	keys: true,
	order: [
		[0, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.RemisionClientePShort = new Tabular.Table({
	name		: "RemisionClientePShort",
	collection	: Collections.Remisiones,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "folio",
			title: "Folio",
		},
		{
			data: "fechaEntrega",
			title: "Fecha de Entrega",
		},
		{
			data: "adeudo",
			title: "Adeudo",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},

		{
			data: "entregado",
			title: "Entregado",
			render (val, type, doc) {
				return val ? "Si" : "No"
			}
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-remision",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[0, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.RemisionClienteH = new Tabular.Table({
	name		: "RemisionClienteH",
	collection	: Collections.Remisiones,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "folio",
			title: "Folio",
		},
		{
			data: "numeroConsecutivo",
			title: "Consecutivo",
			orderable: false,
		},
		{
			data: "etiqueta.color",
			title: "Color",
			orderable: false,
		},
		{
			data: "fechaCreacion",
			title: "Fecha de Remision",
		},
		{
			data: "fechaEntrega",
			title: "Fecha de Entrega",
		},
		{
			data: "fechaEntregada",
			title: "Fecha de Entrega Real",
			render (val, type, doc) {
				if(val){
					return moment(val).format('Y-MM-D')
				}
				return ''
			},
		},
		{
			data: "fechaPagado",
			title: "Fecha de Pago",
			render (val, type, doc) {
				if(val){
					return moment(val).format('Y-MM-D')
				}
				return ''
			},
		},
		{
			data: "total",
			title: "Total",
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},
		{
			data: "_id",
			title: "Estado",
			render (val, type, doc) {
				if(doc.cancelado === 1){
					return "Cancelado"
				} else if(doc.estado === 2) {
					return "Terminado"
				} else {
					return "Pendiente"
				}
			},
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-remision",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	extraFields	: [ "cancelado", "estado" ],
	joins		: [
		{
			from			: "Etiquetas",
			localField		: "idEtiqueta",
			foreignField	: "_id",
			as				: "etiqueta",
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
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

//PRENDAS EN REMISIONES
Schemas.PrendaRemision = new SimpleSchema([
	schemaSetup,
	{
		idRemision: {
			type: String,
		},
		idPrenda: {
			type: String,
		},
		idPrendaSucursal: {
			type: String,
		},
		idServicio: {
			type: String,
		},
		idServicioSucursal: {
			type: String,
		},
		dias: {
			type: Number,
		},
		cantidad: {
			type: Number,
		},
		precio: {
			type: Number,
			decimal: true,
		},
		importe: {
			type: Number,
			decimal: true,
		},
		piezas: {
			type: Number,
		},
		notas: {
			type: String,
		},
	},
])

TabularTables.PrendaRemision = new Tabular.Table({
	name		: "PrendaRemision",
	collection	: Collections.PrendasRemision,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "servicio.siglas",
			title: "Proceso",
		},
		{
			data: "prenda.nombre",
			title: "Prenda",
		},
		{
			data: "cantidad",
			title: "Cant.",
		},
		{
			data: "piezas",
			title: "Piezas",
		},
		{
			data: "importe",
			title: "Importe",
		},
		{
			data: "_id",
			title: "Editar",
			searchable: false,
			orderable: false,
			tmpl: Meteor.isClient && Template.tabularEditButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-editar-prendaRemision",
						color: "color-detail-icon-text"
					},
				}
			},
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
						selector: "js-eliminar-prendaRemision",
						color: "js-modal-prenda-tabular-edit"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Prendas",
			localField		: "idPrenda",
			foreignField	: "_id",
			as				: "prenda",
			unwind			: true,
		},
		{
			from			: "Servicios",
			localField		: "idServicio",
			foreignField	: "_id",
			as				: "servicio",
			unwind			: true,
		},
		{
			from			: "ServiciosSucursal",
			localField		: "idServicioSucursal",
			foreignField	: "_id",
			as				: "serSur",
			unwind			: true,
		},
	],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		// [0, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : true,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.PrendaRemisionDetalle = new Tabular.Table({
	name		: "PrendaRemisionDetalle",
	collection	: Collections.PrendasRemision,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "servicio.siglas",
			title: "Proceso",
		},
		{
			data: "prenda.nombre",
			title: "Prenda",
		},
		{
			data: "cantidad",
			title: "Cant.",
		},
		{
			data: "piezas",
			title: "Piezas",
		},
		{
			data: "importe",
			title: "Importe",
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-prendaRemision",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Prendas",
			localField		: "idPrenda",
			foreignField	: "_id",
			as				: "prenda",
			unwind			: true,
		},
		{
			from			: "Servicios",
			localField		: "idServicio",
			foreignField	: "_id",
			as				: "servicio",
			unwind			: true,
		},
		{
			from			: "ServiciosSucursal",
			localField		: "idServicioSucursal",
			foreignField	: "_id",
			as				: "serSur",
			unwind			: true,
		},
	],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		// [0, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : true,
	// search:{
	// 	onEnterOnly: true
	// }
})

// TabularTables.PrendaInventario = new Tabular.Table({
// 	name		: "PrendaInventario",
// 	collection	: Collections.PrendasRemision,
// 	responsive	: true,
// 	autoWidth	: false,
// 	columns		: [
// 		{
// 			data: "servicio.siglas",
// 			title: "Proceso",
// 		},
// 		{
// 			data: "prenda.nombre",
// 			title: "Prenda",
// 		},
// 		{
// 			data: "cantidad",
// 			title: "Cant.",
// 		},
// 		{
// 			data: "piezas",
// 			title: "Piezas Totales",
// 		},
// 		{
// 			data: "remision.folio",
// 			title: "Remision",
// 		},
// 		{
// 			data: "remision.createdAt",
// 			title: "Creado",
// 			render (val, type, doc) {
// 				if (!val.getDate) return ''
// 				return `${val.getDate()} / ${val.getMonth() + 1} / ${val.getUTCFullYear()}`
// 			},
// 		},
// 		{
// 			data: "sucursal.nombre",
// 			title: "Sucursal",
// 		},
// 	],
// 	extraFields	: [],
// 	joins		: [
// 		{
// 			from			: "Prendas",
// 			localField		: "idPrenda",
// 			foreignField	: "_id",
// 			as				: "prenda",
// 			unwind			: true,
// 		},
// 		{
// 			from			: "Servicios",
// 			localField		: "idServicio",
// 			foreignField	: "_id",
// 			as				: "servicio",
// 			unwind			: true,
// 		},
// 		{
// 			from			: "Remisiones",
// 			localField		: "idRemision",
// 			foreignField	: "_id",
// 			as				: "remision",
// 			unwind			: true,
// 		},
// 		{
// 			from			: "Sucursales",
// 			localField		: "remision.idSucursal",
// 			foreignField	: "_id",
// 			as				: "sucursal",
// 			unwind			: true,
// 		},
// 	],
// 	selector (uId) {
// 		return {
// 			// remision: {
// 			// 	entregado: false
// 			// }
// 			// "remision.idSucursal": "XY5SZLuDAx6fqn6RZ"
// 		}
// 	},
// 	keys: true,
// 	order: [
// 		[0, 'asc'],
// 	],
// 	joinNonReactive : true,
// 	joinNonSearch : false,
// 	// search:{
// 	// 	onEnterOnly: true
// 	// }
// })

TabularTables.PrendaInventario = new Tabular.Table({
	name		: "PrendaInventario",
	collection	: Collections.Remisiones,
	responsive	: true,
	autoWidth	: false,
	columns		: [
        {
			data: "createdAt",
			title: "Creado",
			render (val, type, doc) {
				if (!val.getDate) return ''
				return `${val.getDate()} / ${val.getMonth() + 1} / ${val.getUTCFullYear()}`
			},
        },
        {
			data: "folio",
			title: "Remision",
        },
        // {
		// 	data: "remision.folio",
		// 	title: "Etiqueta",
        // },
        // {
		// 	data: "servicio.siglas",
		// 	title: "Proceso",
        // },
        {
			data: "numPrendas",
			title: "Num. Prendas",
        },
        {
			data: "adeudo",
			title: "Adeudo",
        },
        {
			data: "fechaPagado",
			title: "Fecha Pagado",
        },
        {
			data: "fechaEntregada",
			title: "Fecha Entregado",
        }
	],
	extraFields	: [],
	joins		: [
		// {
		// 	from			: "Prendas",
		// 	localField		: "idPrenda",
		// 	foreignField	: "_id",
		// 	as				: "prenda",
		// 	unwind			: true,
		// },
		// {
		// 	from			: "Servicios",
		// 	localField		: "idServicio",
		// 	foreignField	: "_id",
		// 	as				: "servicio",
		// 	unwind			: true,
		// },
		// {
		// 	from			: "Remisiones",
		// 	localField		: "idRemision",
		// 	foreignField	: "_id",
		// 	as				: "remision",
		// 	unwind			: true,
		// },
		// {
		// 	from			: "Sucursales",
		// 	localField		: "remision.idSucursal",
		// 	foreignField	: "_id",
		// 	as				: "sucursal",
		// 	unwind			: true,
		// },
	],
	selector (uId) {
		return {
			// remision: {
			// 	entregado: false
			// }
			// "remision.idSucursal": "XY5SZLuDAx6fqn6RZ"
		}
	},
	keys: true,
	order: [
		[0, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})