import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, transformHook, transformHookNew } from "./schema"

Collections.Prendas = new Mongo.Collection('Prendas')
Collections.Servicios = new Mongo.Collection('Servicios')

if(Meteor.isServer){
	Collections.Prendas._collection._ensureIndex('idCategoria', {
		background: true,
		name: 'cPrendas_idCategoria',
		unique: false,
		sparse: false
	})
	Collections.Prendas._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cPrendas_idSucursal',
		unique: false,
		sparse: false
	})
	// Collections.Prendas.rawCollection().createIndex({
	// 	idCategoria	: 1,
	// 	idSucursal	: 1
	// })
}

//PRENDAS
Schemas.Prenda = new SimpleSchema([
	schemaSetup,
	{
		idCategoria: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Categoría",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Seleccionar Opción",
									value: "",
									disabled: true
								},
							],
							vals = Collections.Categorias.find().fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						return opts
					},
				},
			},
		},
		clave: {
			type: String,
			autoform: {
				hidden: true,
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Clave",
					placeholder: "Ingresar Clave",
				},
			},
		},
		nombre: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Ingresar Nombre",
				},
			},
		},
		cantidad: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Cantidad",
					placeholder: "Indicar cantidad de prendas",
					aN: {
						allowDecimalPadding: false,
						minimumValue: "1",
						digitGroupSeparator: "",
					},
				},
			},
		},
		precio: {
			type: Number,
			decimal: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Precio",
					placeholder: "Ingresar Precio",
					aN: {
						currencySymbol:"$",
						minimumValue: "0.00",
						digitGroupSeparator: "",
					},
				},
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormPrenda: transformHookNew(afHook('Prendas', 'Prenda'), [{type: 'before', method: 'method'}, {type:'onSuccess'}, {type: 'before', method: 'method-update'}, {type: 'after', method: 'method'}], function (hook, doc, error, result) {
			switch (hook.type) {
				case 'before':
					switch (hook.method) {
						case 'method':
						function pad(input, length) {
    				return Array(length - Math.floor(Math.log10(input))).join('0') + input;
						}
						const prenda = Collections.Prendas.findOne({idCategoria:doc.idCategoria}, {sort: {clave: -1}})
							let prendasCount = 0,
									finalCount = 0
							if (prenda) {
								prendasCount = parseInt(prenda.clave)
							}
							finalCount = prendasCount + 1
							doc.clave = pad(finalCount, 3);
							return doc
						break;
						case 'method-update':
							doc.$set.idCategoria = doc.idCategoria
							return doc
						break;
					}
				break;
				case 'after':
					if (hook.method == 'method') {
						// const sucursalesSub = Meteor.subscribe('simplePublish', 'Sucursales', {})
						// Tracker.autorun( computation => {
						// 	if (sucursalesSub.ready()) {
								const sucursales = Collections.Sucursales.find().fetch(),
								prenda = Collections.Prendas.findOne({_id:result})
								for (x of sucursales) {
									const presuc = {
										idPrenda: result,
										idSucursal: x._id,
										idCategoria: prenda.idCategoria,
										precio: prenda.precio,
										cantidad: prenda.cantidad
									}
									Meteor.call('createPreSuc', presuc)
								}
								// computation.stop()
								// sucursalesSub.stop()
						// 	}
						// })
					}
				break;
			}
		}),
	})
}

TabularTables.Prendas = new Tabular.Table({
	name		: "Prendas",
	collection	: Collections.Prendas,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "categoria.sigla",
			title: "Categoria",
		},
		{
			data: "clave",
			title: "Clave",
		},
		{
			data: "nombre",
			title: "Prenda",
		},
		{
			data: "cantidad",
			title: "Cantidad",
			searchable: false,
		},
		{
			data: "precio",
			title: "Precio",
			searchable: false,
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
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
						selector: "js-editar-prenda color-edit-icon-text",
						color: "color-edit-icon-text"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Categorias",
			localField		: "idCategoria",
			foreignField	: "_id",
			as				: "categoria",
			unwind			: true,
		},
	],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[0, 'asc'],
		[1, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.buscarPrendas = new Tabular.Table({
	name		: "buscarPrendas",
	collection	: Collections.Prendas,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "categoria.sigla",
			title: "Categoria",
		},
		{
			data: "clave",
			title: "Clave",
		},
		{
			data: "nombre",
			title: "Prenda",
		},
		{
			data: "cantidad",
			title: "Cantidad",
			searchable: false,
		},
		{
			data: "precio",
			title: "Precio",
			searchable: false,
			render (val, type, doc) {
				return numeral(val).format('$0,0.00')
			},
		},
		{
			data: "_id",
			title: "Seleccionar",
			tmpl: Meteor.isClient && Template.tabularCheck,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-seleccionar-prenda",
						color: "color-detail-icon-text"
					},
				}
			},
		},
	],
	extraFields	: [],
	joins		: [
		{
			from			: "Categorias",
			localField		: "idCategoria",
			foreignField	: "_id",
			as				: "categoria",
			unwind			: true,
		},
	],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[1, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

//SERVICIOS
Schemas.Servicio = new SimpleSchema([
	schemaSetup,
	{
		siglas: {
			type: String,
			optional: false,
			max: 3,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Siglas",
					placeholder: "Ingresar Siglas (3 max.)",
				},
			},
		},
		nombre: {
			type: String,
			optional: false,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Nombre",
					placeholder: "Ingresar nombre del servicio",
				},
			},
		},
		porcentajeCobro: {
			type: Number,
			decimal: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Porcentaje",
					placeholder: "100% es el precio Original",
					aN: {
						allowDecimalPadding		: false,
						decimalPlacesOverride	: 2,
						currencySymbol			: " %",
						currencySymbolPlacement	: "s",
						minimumValue			: "0",
						digitGroupSeparator		: "",
					},
				},
			},
		},
		dias: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Dias",
					placeholder: "Ingresar dias para la entrega",
					aN: {
						minimumValue: "0",
						maximumValue: "365",
						digitGroupSeparator: "",
					},
				},
			},
		},
		etiquetaRoja: {
			type: Boolean,
			autoform: {
				label: false,
				afFieldInput: {
					type: "checkBoxProyecto",
					inputTitle: "Servicio Urgente :",
				},
			},
		},
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormServicio: transformHookNew(afHook('Servicios', 'Servicio'), [{ type: 'before', method: 'method'}, {type:'onSuccess'}, {type: 'before', method: 'method-update'}, {type: 'after', method: 'method'}], function (hook, doc, error, result) {
			switch (hook.type) {
				case 'before':
					switch (hook.method) {
						case 'method':
							if (doc.siglas == undefined) {
								doc.siglas = false
								doc.porcentajeCobro = doc.porcentajeCobro/100
								return doc
							} else {
								doc.siglas = doc.siglas.toUpperCase()
								doc.porcentajeCobro = doc.porcentajeCobro/100
								return doc
							}
						break;
						case 'method-update':
							if(doc.$set.siglas == undefined) {
								doc.$set.siglas = false
								doc.$set.porcentajeCobro = doc.$set.porcentajeCobro/100
								return doc
							} else {
								doc.$set.siglas = doc.$set.siglas.toUpperCase()
								doc.$set.porcentajeCobro = doc.$set.porcentajeCobro/100
								return doc
							}
						break;
					}
				break;
				case 'after':
					if (hook.method == 'method') {
						// const sucursalesSub = Meteor.subscribe('simplePublish', 'Sucursales', {})
						// Tracker.autorun( computation => {
						// 	if (sucursalesSub.ready()) {
								const sucursales = Collections.Sucursales.find().fetch(),
									servicio = Collections.Servicios.findOne({_id:result})
								for (x of sucursales) {
									const sersuc = {
										idServicio: result,
										porcentajeCobro: servicio.porcentajeCobro,
										dias: servicio.dias,
										idSucursal: x._id,
										bloqueado: false
									}
									Meteor.call('createSerSuc', sersuc)
								}
						// 		computation.stop()
						// 		sucursalesSub.stop()
						// 	}
						// })
					}
				break;
			}
		}),
	})
}

TabularTables.Servicios = new Tabular.Table({
	name		: "Servicios",
	collection	: Collections.Servicios,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "siglas",
			title: "Siglas",
		},
		{
			data: "nombre",
			title: "Servicio",
		},
		{
			data: "etiquetaRoja",
			title: "Tipo de etiqueta",
			render (val, type, doc) {
				if (val) {
					return "Urgente"
				} else {
					return "Diaria/Sucursal"
				}
			},
		},
		{
			data: "porcentajeCobro",
			title: "Porcentaje",
			render (val, type, doc) {
				return numeral(val).format('0%')
			},
		},
		{
			data: "dias",
			title: "Días",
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
						selector: "js-editar-servicio color-edit-icon-text",
						color: "color-edit-icon-text"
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
