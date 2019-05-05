import Tabular from 'meteor/aldeed:tabular'
import { Schemas, TabularTables, Collections, schemaSetup, afHook, afImageHook, afImageHook_adrian, transformHook, transformHookNew, afImageFileHook } from "./schema"

Collections.Sucursales = new Mongo.Collection('Sucursales')
Collections.Etiquetas = new Mongo.Collection('Etiquetas')
Collections.ServiciosSucursal = new Mongo.Collection('ServiciosSucursal')
Collections.PrendasSucursal = new Mongo.Collection('PrendasSucursal')

if(Meteor.isServer){
	Collections.Etiquetas._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cPrendasRemision_idSucursal',
		unique: false,
		sparse: false
	})
	// Collections.Etiquetas.rawCollection().createIndex({
	// 	idSucursal	: 1
	// })
	Collections.ServiciosSucursal._collection._ensureIndex('idServicio', {
		background: true,
		name: 'cPrendasRemision_idServicio',
		unique: false,
		sparse: false
	})
	Collections.ServiciosSucursal._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cPrendasRemision_idSucursal',
		unique: false,
		sparse: false
	})
	// Collections.ServiciosSucursal.rawCollection().createIndex({
	// 	idServicio	: 1,
	// 	idSucursal	: 1
	// })
	Collections.PrendasSucursal._collection._ensureIndex('idPrenda', {
		background: true,
		name: 'cPrendasSucursal_idPrenda',
		unique: false,
		sparse: false
	})
	Collections.PrendasSucursal._collection._ensureIndex('idSucursal', {
		background: true,
		name: 'cPrendasSucursal_idSucursal',
		unique: false,
		sparse: false
	})
	Collections.PrendasSucursal._collection._ensureIndex('idCategoria', {
		background: true,
		name: 'cPrendasSucursal_idCategoria',
		unique: false,
		sparse: false
	})
	// Collections.PrendasSucursal.rawCollection().createIndex({
	// 	idPrenda	: 1,
	// 	idSucursal	: 1,
	// 	idCategoria	: 1
	// })
}

//SUCURSALES
Schemas.Sucursal = new SimpleSchema([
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
				},
			},
		},
		siglas: {
			type: String,
			max: 3,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Siglas",
					placeholder: "Ingresar Siglas (3 max.)",
				}
			}
		},
		maxRenglones: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Renglones por remisión",
					placeholder: "Ingresar máximo de renglones",
					aN: {
						// allowDecimalPadding: false,
						minimumValue: "1",
						maximumValue: "9999999999",
						digitGroupSeparator: "",
					},
				},
			},
		},
		direccion: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textareaProyecto",
					inputTitle: "Dirección",
					placeholder: "Ingresar Dirección",
				},
			},
		},
		telefono: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Teléfono",
					placeholder: "Ingresar Teléfono",
					aN: {
						allowDecimalPadding: false,
						minimumValue: "0",
						digitGroupSeparator: "",
					},
				},
			},
		},
		matriz: {
			type: Boolean,
			autoform: {
				label: false,
				afFieldInput: {
					type: "checkBoxProyecto",
					inputTitle: "¿Es la matriz?",
				},
			},
		},
		idMatriz: {
			type: String,
			optional: true,
			custom () {
				if (!this.field('matriz').value && !this.value) {
					return "required"
				}
			},
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Matriz de esta sucursal",
					firstOption: false,
					selector: "js-id-matriz",
					options () {
						const opts = [
								{
									label: "Seleccionar matriz",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find({ matriz: true }).forEach((val, i, collection) => {
								opts.push({
									label: val.nombre,
									value: val._id
								})
							})
						return opts
					},
				},
			},
		},
		contrasena: {
			type: String,
			min: 4,
			max: 10,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Contraseña de la sucursal",
					placeholder: "4 a 10 caracteres",
				},
			},
		},
		logo: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Logo de Sucursal",
					firstOption: false,
					selector: "js-logo-sucursal",
					options () {
						const opts = [
								{
									label: "Seleccionar Logo",
									value: "",
									disabled: true,
								},
								{
									label: "Tintorama",
									value: "tintorama",
								},
								{
									label: "Laundry Box",
									value: "laundryBox",
								},
							]
						return opts
					},
				},
			},
		},
		codigoPostal: {
			type: Number,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Código Postal",
					placeholder: "Ingresar Código Postal",
					aN: {
						allowDecimalPadding: false,
						minimumValue: "0",
						digitGroupSeparator: "",
					},
				},
			},
		},
		rfc:{
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "RFC",
					placeholder: "Ingresar RFC",
				}
			}
		},
		razonSocial:{
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Razon Social",
					placeholder: "Ingresar Razon Social",
				}
			}
		},
		imagenFactura:{
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "imageProyecto",
					btnTitle: "Adjuntar Imagen",
					border: true,
				}
			}
		},
		consecutivo: {
			type: Number,
			optional: true,
		},
		contFacturasEmitidas: {
			type: Number,
			optional: true,
		},
	},
])

Schemas.SucursalUpdate = new SimpleSchema([
	schemaSetup,
	__.assignIn(__.omit(Schemas.Sucursal._schema, ['matriz']), {
		idMatriz: {
			type: String,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Matriz de esta sucursal",
					firstOption: false,
					selector: "js-id-matriz",
					options () {
						const opts = [
								{
									label: "Seleccionar matriz",
									value: "",
									disabled: true,
								},
							],
							vals = Collections.Sucursales.find({ matriz: true }).forEach((val, i, collection) => {
								opts.push({
									label: val.nombre,
									value: val._id
								})
							})
						return opts
					},
				},
			},
		},
	})
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormSucursal: transformHookNew(afImageFileHook('Sucursales', 'Sucursal', 'SucursalUpdate'), [{ type: 'before', method: 'method'}, {type:'onSuccess'}, {type: 'before', method: 'method-update'}, {type: 'after', method: 'method'}, {type: 'after', method: 'method-update'}], function (hook, doc, error, result) {
			switch (hook.type) {
				case 'before':
					switch (hook.method) {
						case 'method':
							if (doc.siglas == undefined) {
								doc.siglas = false
								return doc
							} else {
								doc.siglas = doc.siglas.toUpperCase()
								doc.consecutivo = 1
								return doc
							}
							break;
						case 'method-update':
							if(doc.$set.siglas == undefined){
								doc.$set.siglas = false
								return doc
							} else {
								doc.$set.siglas = doc.$set.siglas.toUpperCase()
								return doc
							}
							break;
					}
				break;
				case 'after':
					if (hook.method == 'method') {
						//IMAGEN S3
						if (error) {
							console.log(error) // eslint-disable-line no-console
							Materialize.toast('Ocurrió un error en el servidor', 3500, 'toast-negative')
						} else if (result) {
							const inputImage = this.template.data.images,
							inputFile = this.template.data.files
							if (inputImage) {
								Object.values(inputImage).forEach(file => {
									const f = file,
									key = f.dataset.schemaKey
									if (f.files) {
										window.S3.upload(
											{
												files   : f.files,
												path    : result
											},
											(errorS3, resultS3) => {
												if (errorS3) {
													console.log(errorS3, f.files) // eslint-disable-line no-console
													Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
												} else if (resultS3) {
													Meteor.call('setImage', 'Sucursales', result, resultS3, key, (callError, callResult) => {
														if (callError) {
															console.log(callError) // eslint-disable-line no-console
															Materialize.toast('Ocurrió un error en el servidor', 3500, 'toast-negative')
														} else if (callResult) {
															if (this.currentDoc !== undefined) {
																if (this.currentDoc[key] && this.currentDoc[key].relative_url) {
																	window.S3.delete(
																		this.currentDoc[key].relative_url,
																		errorS3Delete => {
																			if (errorS3Delete) {
																				console.log(errorS3Delete, f.files) // eslint-disable-line no-console
																				Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
																			}
																		}
																	)
																}
															}
														}
													})
												}
											}
										)
									}
								})
							}
							if (inputFile) {
								Object.values(inputFile).forEach(file => {
									const f = file,
									key = f.dataset.schemaKey
									if (f.files) {
										window.S3.upload(
											{
												files   : f.files,
												path    : result
											},
											(errorS3, resultS3) => {
												if (errorS3) {
													console.log(errorS3, f.files) // eslint-disable-line no-console
													Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
												} else if (resultS3) {
														Meteor.call('setFile', 'Sucursales', result, resultS3, key, (callError, callResult) => {
															if (callError) {
																console.log(callError) // eslint-disable-line no-console
																Materialize.toast('Ocurrió un error en el servidor', 3500, 'toast-negative')
															} else if (callResult) {
																if (this.currentDoc[key] && this.currentDoc[key].relative_url) {
																	window.S3.delete(
																		this.currentDoc[key].relative_url,
																		errorS3Delete => {
																			if (errorS3Delete) {
																				console.log(errorS3Delete, f.files) // eslint-disable-line no-console
																				Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
																			}
																		}
																	)
																}
															}
														})
												}
											}
										)
									}
								})
							}
						}
						// //END IMAGEN
						// const serviciosSub = Meteor.subscribe('simplePublish', 'Servicios', {}),
						// 	prendasSub = Meteor.subscribe('simplePublish', 'Prendas', {})
						// Tracker.autorun( computation => {
						// 	if (serviciosSub.ready() && prendasSub.ready()) {
								const servicios = Collections.Servicios.find().fetch(),
									prendas = Collections.Prendas.find().fetch()
								for (x of servicios) {
									const sersuc = {
										idServicio: x._id,
										porcentajeCobro: x.porcentajeCobro,
										dias: x.dias,
										idSucursal: result,
										bloqueado: false
									}
									Meteor.call('createSerSuc', sersuc)
								}
								for (x of prendas) {
									const presuc = {
										idPrenda: x._id,
										idSucursal: result,
										idCategoria: x.idCategoria,
										precio: x.precio,
										cantidad: x.cantidad
									}
									Meteor.call('createPreSuc', presuc)
								}
						// 		computation.stop()
						// 		serviciosSub.stop()
						// 		prendasSub.stop()
						// 	}
						// })
					}
					if (hook.method == 'method-update') {
						if (error) {
							console.log(error) // eslint-disable-line no-console
							Materialize.toast('Ocurrió un error en el servidor', 3500, 'toast-negative')
						} else if (result) {
							const inputImage = this.template.data.images,
							inputFile = this.template.data.files
							if (inputImage) {
								Object.values(inputImage).forEach(file => {
									const f = file,
									key = f.dataset.schemaKey
									if (f.files) {
										window.S3.upload(
											{
												files   : f.files,
												path    : result
											},
											(errorS3, resultS3) => {
												if (errorS3) {
													console.log(errorS3, f.files) // eslint-disable-line no-console
													Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
												} else if (resultS3) {
													Meteor.call('setImage', 'Sucursales', result, resultS3, key, (callError, callResult) => {
														if (callError) {
															console.log(callError) // eslint-disable-line no-console
															Materialize.toast('Ocurrió un error en el servidor', 3500, 'toast-negative')
														} else if (callResult) {
															if (this.currentDoc[key] && this.currentDoc[key].relative_url) {
																window.S3.delete(
																	this.currentDoc[key].relative_url,
																	errorS3Delete => {
																		if (errorS3Delete) {
																			console.log(errorS3Delete, f.files) // eslint-disable-line no-console
																			Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
																		}
																	}
																)
															}
														}
													})
												}
											}
										)
									}
								})
							}
							if (inputFile) {
								Object.values(inputFile).forEach(file => {
									const f = file,
									key = f.dataset.schemaKey
									if (f.files) {
										window.S3.upload(
											{
												files   : f.files,
												path    : result
											},
											(errorS3, resultS3) => {
												if (errorS3) {
													console.log(errorS3, f.files) // eslint-disable-line no-console
													Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
												} else if (resultS3) {
														Meteor.call('setFile', 'Sucursales', result, resultS3, key, (callError, callResult) => {
															if (callError) {
																console.log(callError) // eslint-disable-line no-console
																Materialize.toast('Ocurrió un error en el servidor', 3500, 'toast-negative')
															} else if (callResult) {
																if (this.currentDoc[key] && this.currentDoc[key].relative_url) {
																	window.S3.delete(
																		this.currentDoc[key].relative_url,
																		errorS3Delete => {
																			if (errorS3Delete) {
																				console.log(errorS3Delete, f.files) // eslint-disable-line no-console
																				Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'toast-negative')
																			}
																		}
																	)
																}
															}
														})
												}
											}
										)
									}
								})
							}
						}
					}
				break;
			}
		}),
	})
}

TabularTables.Sucursales = new Tabular.Table({
	name		: "Sucursales",
	collection	: Collections.Sucursales,
	responsive	: true,
	autoWidth	: false,
	path		: {
		name: "detalleSucursal",
		vars: [
			{ id: "_id" },
		],
	},
	columns		: [
		{
			data: "nombre",
			title: "Nombre",
		},
		{
			data: "telefono",
			title: "Teléfono",
			orderable: false,
		},
		{
			data: "direccion",
			title: "Dirección",
		},
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularGenericButton,
			tmplContext (self) {
				return {
					self,
					data: {
						iconType: true,
						selector: "js-edit-sucursal color-edit-icon-text",
						icon: "border_color",
					}
				}
			},
			orderable: false,
			searchable: false,
		},
		{
			data: "_id",
			title: "Detalle",
			tmpl: Meteor.isClient && Template.tabularDetailButton,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-detalle-sucursal",
						color: "color-detail-icon-text"
					},
				}
			},
		},
		{
			data: "createdAt",
			title: "created",
			visible: false,
			searchable: false,
		},
	],
	extraFields	: [],
	joins		: [],
	selector (uId) {
		return {}
	},
	keys: true,
	order: [
		[5, 'asc'],
	],
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.BuscarSucursal = new Tabular.Table({
	name		: "BuscarSucursal",
	collection	: Collections.Sucursales,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "nombre",
			title: "Nombre",
		},
		{
			data: "telefono",
			title: "Teléfono",
		},
		{
			data: "direccion",
			title: "Dirección",
		},
		{
			data: "_id",
			title: "Seleccionar",
			tmpl: Meteor.isClient && Template.tabularCheck,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-seleccionar-sucursal",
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

//ETIQUETAS
Schemas.Etiqueta = new SimpleSchema([
	schemaSetup,
	{
		color: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textProyecto",
					inputTitle: "Color",
					placeholder: "Ingresar nombre del color",
				},
			},
		},
		colorHex: {
			type:String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "colorProyecto",
					inputTitle: 'Selector',
				}
			}
		},
		numerosConsecutivos: {
			type: [Number],
			blackbox: true,
			optional: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "textareaProyecto",
					inputTitle: 'Numeros Consecutivos',
				}
			}
		},
		idSucursal: {
			type	: String,
			optional: true,
		}
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormEtiqueta: transformHook(afHook('Etiquetas', 'Etiqueta'), 'method', function (method, doc) {
			doc.idSucursal = FlowRouter.getParam('id')
			doc.numerosConsecutivos = []
			const sucursal = Collections.Sucursales.findOne({_id: FlowRouter.getParam('id')}),
				numPrendas = sucursal.maxRenglones
			for (i = 1; i <= numPrendas; i++) {
			    doc.numerosConsecutivos.push(1)
			}
			return doc
		}),
	})
}

TabularTables.Etiquetas = new Tabular.Table({
	name: "Etiquetas",
	collection: Collections.Etiquetas,
	columns: [
		{
			data: "colorHex",
			title: "Color",
			tmpl: Meteor.isClient && Template.tabularViewColor,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-color-etiqueta",
						color: self.colorHex
					},
				}
			},
			orderable: false,
			searchable: false,
		},
		{
			data: "color",
			title: "Nombre",
		},
		// {
		// 	data: "numeroConsecutivo",
		// 	title: "Consecutivo",
		// },
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularEditButtondata,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-editar-etiqueta color-edit-icon-text",
						color: "color-edit-icon-text"
					},
				}
			},
			orderable: false,
			searchable: false,
		}
	],
	joins		: [{
		from			: "Sucursales",
		localField		: "idSucursal",
		foreignField	: "_id",
		as				: "sucursal",
		unwind			: true,
	}],
	extraFields: ["idSucursal"],
	responsive: true,
	autoWidth: false,
	order: [
		[0, 'asc'],
	],
	keys: true,
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

//SERVICIOS SUCURSAL
Schemas.ServicioSucursal = new SimpleSchema([
	schemaSetup,
	{
		idServicio: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Servicio",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Seleccionar Opción",
									value: "",
									disabled: true
								},
							],
							vals = Collections.Servicios.find().fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						// Collections.Servicios.find().fetch().forEach((val,i,collection)=>{
						// 	opts.push({ value: val._id, label: val.nombre })
						// })
						return opts
					},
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
		idSucursal: {
			type	: String,
			optional: true,
		},
		bloqueado: {
			type	: Boolean,
			optional: true,
		}
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormServicioSucursal: transformHookNew(afHook('ServiciosSucursal', 'ServicioSucursal'), [{ type: 'before', method: 'method'}, {type:'onSuccess'}, {type: 'before', method: 'method-update'}], function (hook, doc, error, result) {
			switch (hook.method) {
				case 'method':
					doc.idSucursal = FlowRouter.getParam('id')
					doc.porcentajeCobro = doc.porcentajeCobro/100
					return doc
					break;
				case 'method-update':
					doc.$set.porcentajeCobro = doc.$set.porcentajeCobro/100
					return doc
					break;
			}
		}),
	})
}

TabularTables.ServiciosSucursal = new Tabular.Table({
	name: "ServiciosSucursal",
	collection: Collections.ServiciosSucursal,
	columns: [
		{
			data: "servicio.nombre",
			title: "Servicio",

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
			data: "bloqueado",
			title: "Bloquear",
			tmpl: Meteor.isClient && Template.tabularBlockFunction,
			tmplContext (self) {
				const data = {}
				if (!self.bloqueado) {
					data.selector = "js-bloquear-serSuc"
					data.color = "color-unblock-text"
					data.icon = "fa-unlock-alt"
				} else {
					data.selector = "js-desbloquear-serSuc"
					data.color = "color-block-text"
					data.icon = "fa-lock"
				}
				return { self, data, }
			},
			orderable: false,
			searchable: false,
		},
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularEditButtondata,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-editar-servicioSucursal",
						color: "color-edit-icon-text"
					},
				}
			},
			orderable: false,
			searchable: false,
		},
	],
	extraFields: ["idSucursal"],
	joins: [
		{
			from			: "Servicios",
			localField		: "idServicio",
			foreignField	: "_id",
			as				: "servicio",
			unwind			: true,
		}
	],
	responsive: true,
	autoWidth: false,
	order: [
		[0, 'asc'],
	],
	keys: true,
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

//ASIGNACION DE ETIQUETAS A DIAS
Schemas.etiquetaDia = new SimpleSchema([
	schemaSetup,
	{
		idDia: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: 'hidden'
				},
			},
		},
		idSucursal: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: 'hidden'
				},
			},
		},
		idEtiqueta: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Etiqueta",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Seleccionar Opción",
									value: "",
									disabled: true
								},
							]
						Collections.Etiquetas.find({idSucursal:FlowRouter.getParam('id')}).forEach((val,i,collection)=>{
							opts.push({ value: val._id, label: val.color })
						})
						return opts
					},
				},
			},
		},
	},
])

//PRENDAS SUCURSAL
Schemas.PrendaSucursal = new SimpleSchema([
	schemaSetup,
	{
		idPrenda: {
			type: String,
			autoform: {
				label: false,
				afFieldInput: {
					type: "selectProyecto",
					inputTitle: "Prenda",
					firstOption: false,
					options () {
						let opts = [
								{
									label: "Seleccionar Opción",
									value: "",
									disabled: true
								},
							],
							vals = Collections.Prendas.find().fetch()
						vals.map(i => {
							opts.push({ value: i._id, label: i.nombre })
						})
						// Collections.Servicios.find().fetch().forEach((val,i,collection)=>{
						// 	opts.push({ value: val._id, label: val.nombre })
						// })
						return opts
					},
				},
			},
		},
		idSucursal: {
			type	: String,
		},
		idCategoria: {
			type	: String,
		},
		precio: {
			type: Number,
			decimal: true,
			autoform: {
				label: false,
				afFieldInput: {
					type: "numberProyecto",
					inputTitle: "Precio",
					placeholder: "Especificar precio",
					aN: {
						allowDecimalPadding		: false,
						decimalPlacesOverride	: 2,
						currencySymbol			: "$",
						currencySymbolPlacement	: "p",
						minimumValue			: "0",
						digitGroupSeparator		: ",",
					},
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
					placeholder: "Cantidad de piezas",
					aN: {
						minimumValue			: "1",
						digitGroupSeparator		: ",",
					},
				},
			},
		}
	},
])

if (Meteor.isClient) {
	AutoForm.hooks({
		autoFormPrendaSucursal: transformHookNew(afHook('PrendasSucursal', 'PrendaSucursal'), [{ type: 'before', method: 'method'}, {type:'onSuccess'}, {type: 'before', method: 'method-update'}], function (hook, doc, error, result) {
			switch (hook.method) {
				case 'method':
					doc.idSucursal = FlowRouter.getParam('id')
					return doc
					break;
				case 'method-update':
					return doc
					break;
			}
		}),
	})
}

TabularTables.PrendasSucursal = new Tabular.Table({
	name: "PrendasSucursal",
	collection: Collections.PrendasSucursal,
	columns: [
		{
			data: "categoria.sigla",
			title: "Categoria",

		},
		{
			data: "prenda.clave",
			title: "Clave",

		},
		{
			data: "prenda.nombre",
			title: "Prenda",

		},
		{
			data: "precio",
			title: "Precio",
			render (val, type, doc) {
				return numeral(val).format('$0.00')
			},
		},
		// {
		// 	data: "bloqueado",
		// 	title: "Bloquear",
		// 	tmpl: Meteor.isClient && Template.tabularBlockFunction,
		// 	tmplContext (self) {
		// 		const data = {}
		// 		if (!self.bloqueado) {
		// 			data.selector = "js-bloquear-serSuc"
		// 			data.color = "color-unblock-text"
		// 			data.icon = "fa-unlock-alt"
		// 		} else {
		// 			data.selector = "js-desbloquear-serSuc"
		// 			data.color = "color-block-text"
		// 			data.icon = "fa-lock"
		// 		}
		// 		return { self, data, }
		// 	},
		// 	orderable: false,
		// 	searchable: false,
		// },
		{
			data: "_id",
			title: "Editar",
			tmpl: Meteor.isClient && Template.tabularEditButtondata,
			tmplContext (self) {
				return {
					self,
					data: {
						selector: "js-editar-prendaSucursal",
						color: "color-edit-icon-text"
					},
				}
			},
			orderable: false,
			searchable: false,
		},
	],
	extraFields: ["idSucursal"],
	joins: [
		{
			from			: "Prendas",
			localField		: "idPrenda",
			foreignField	: "_id",
			as				: "prenda",
			unwind			: true,
		},
		{
			from			: "Categorias",
			localField		: "idCategoria",
			foreignField	: "_id",
			as				: "categoria",
			unwind			: true,
		}
	],
	responsive: true,
	autoWidth: false,
	order: [
		[0, 'asc'],
	],
	keys: true,
	joinNonReactive : true,
	joinNonSearch : false,
	// search:{
	// 	onEnterOnly: true
	// }
})

TabularTables.buscarPrendasSucursal = new Tabular.Table({
	name		: "buscarPrendasSucursal",
	collection	: Collections.PrendasSucursal,
	responsive	: true,
	autoWidth	: false,
	columns		: [
		{
			data: "categoria.sigla",
			title: "Categoria",
		},
		{
			data: "prenda.clave",
			title: "Clave",
		},
		{
			data: "prenda.nombre",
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
		{
			from			: "Prendas",
			localField		: "idPrenda",
			foreignField	: "_id",
			as				: "prenda",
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
	joinNonSearch : true,
	// search:{
	// 	onEnterOnly: true
	// }
})
