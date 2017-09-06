export const Schemas = {},
	Collections = {},
	TabularTables = {},
	schemaSetup = new SimpleSchema({
		collection: {
			type: String,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			}
		},
		schema: {
			type: String,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			}
		},
		setRole: {
			type: [String],
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			}
		},
		"setRole.$": {
			type: String,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			}
		},
		other: {
			type: Object,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			},
			blackbox: true,
		},
		modifier: {
			type: String,
			optional: true,
			autoform: {
				hidden: true,
				label: false,
			},
		},
	}),
	afHook = (collection, schema, updateSchema) => (
		{
			before: {
				method (doc) {
					doc.collection = collection
					doc.schema = schema
					return doc
				},
				'method-update' (doc) {
					if (doc.$set) {
						doc.$set.collection = collection
						doc.$set.schema = updateSchema || schema
						return doc
					} else {
						return false
					}
				},
			},
			after: {
				method (error, result) {},
				'method-update' (error, result) {},
			},
			onSuccess (type, result) {
				Materialize.toast('Registro guardado con éxito', 2500, 'green')
			},
			onError (type, result) {},
		}
	),
	afImageHook = (collection, schema, updateSchema) => (
		{
			before: {
				method (doc) {
					doc.collection = collection
					doc.schema = schema
					return doc
				},
				'method-update' (doc) {
					if (doc.$set) {
						if (!this.template.find('.proyecto-image-input[type=file]').files.length) {
							delete doc.$unset
						}
						doc.$set.collection = collection
						doc.$set.schema = updateSchema || schema
						return doc
					} else {
						return false
					}
				},
			},
			after: {
				method (error, result) {
					if (error) {
						console.log(error)
						Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
					} else if (result) {
						let input = this.template.find('input.proyecto-image-input')
						if (input.files.length) {
							S3.upload(
								{
									files: input.files,
									path: result,
								},
								(errorS3, resultS3) => {
									if (errorS3) {
										console.log(errorS3, input.files)
										Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'red')
									} else if (resultS3) {
										Meteor.call('setImage', collection, result, resultS3, (callError, callResult) => {
											if (callError) {
												console.log(callError)
												Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
											} else if (callResult) {
												let modal = findParentContext('Template.proyectoModal', this.template.find(`#${this.formId}`))
												modal.modalReady(false)
												modal.editAutoForm(false)
												Meteor.defer(() => {
													AutoForm._forceResetFormValues(this.formId)
												})
											}
										})
									}
								}
							)
						}
					}
				},
				'method-update' (error, result) {
					if (error) {
						console.log(error)
						Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
					} else if (result) {
						let input = this.template.find('input.proyecto-image-input')
						if (input.files.length) {
							S3.upload(
								{
									files: input.files,
									path: result,
								},
								(errorS3, resultS3) => {
									if (errorS3) {
										console.log(errorS3, input.files)
										Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'red')
									} else if (resultS3) {
										Meteor.call('setImage', collection, result, resultS3, (callError, callResult) => {
											if (callError) {
												console.log(callError)
												Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
											} else if (callResult) {
												if (this.currentDoc.imagen && this.currentDoc.imagen.relative_url) {
													S3.delete(
														this.currentDoc.imagen.relative_url,
														(errorS3, resultS3) => {
															if (errorS3) {
																console.log(errorS3, input.files)
																Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'red')
															}
														}
													)
												}
												let modal = findParentContext('Template.proyectoModal', this.template.find(`#${this.formId}`))
												modal.modalReady(false)
												modal.editAutoForm(false)
												Meteor.defer(() => {
													AutoForm._forceResetFormValues(this.formId)
												})
											}
										})
									}
								}
							)
						}
					}
				},
			},
			onSuccess (type, result) {
				Materialize.toast('Registro guardado con éxito', 2500, 'green')
			},
			onError (type, result) {},
		}
	),
	afFileHook = (collection, schema, updateSchema) => (
		{
			before: {
				method (doc) {
					doc.collection = collection
					doc.schema = schema
					return doc
				},
				'method-update' (doc) {
					if (doc.$set) {
						if (!this.template.find('.js-proyecto-file-input[type="file"]').files.length) {
							delete doc.$unset
						}
						doc.$set.collection = collection
						doc.$set.schema = updateSchema || schema
						return doc
					} else {
						return false
					}
				},
			},
			after: {
				method (error, result) {
					if (error) {
						console.log(error)
						Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
					} else if (result) {
						const input = this.template.find('.js-proyecto-file-input[type="file"]'),
							key = input.dataset.schemaKey
						if (input.files.length) {
							S3.upload(
								{
									files: input.files,
									path: result,
								},
								(errorS3, resultS3) => {
									if (errorS3) {
										console.log(errorS3, input.files)
										Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'red')
									} else if (resultS3) {
										Meteor.call('setFile', collection, result, resultS3, key, (callError, callResult) => {
											if (callError) {
												console.log(callError)
												Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
											} else if (callResult) {
												const modal = findParentContext('Template.proyectoModal', this.template.find(`#${this.formId}`))
												modal.modalReady(false)
												modal.editAutoForm(false)
												Meteor.defer(() => {
													AutoForm._forceResetFormValues(this.formId)
												})
											}
										})
									}
								}
							)
						}
					}
				},
				'method-update' (error, result) {
					if (error) {
						console.log(error)
						Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
					} else if (result) {
						const input = this.template.find('.js-proyecto-file-input[type="file"]'),
							key = input.dataset.schemaKey
						if (input.files.length) {
							S3.upload(
								{
									files: input.files,
									path: result,
								},
								(errorS3, resultS3) => {
									if (errorS3) {
										console.log(errorS3, input.files)
										Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'red')
									} else if (resultS3) {
										Meteor.call('setFile', collection, result, resultS3, key, (callError, callResult) => {
											if (callError) {
												console.log(callError)
												Materialize.toast('Ocurrió un error en el servidor', 3500, 'red')
											} else if (callResult) {
												if (this.currentDoc[key] && this.currentDoc[key].relative_url) {
													S3.delete(
														this.currentDoc[key].relative_url,
														(errorS3, resultS3) => {
															if (errorS3) {
																console.log(errorS3, input.files)
																Materialize.toast('Ocurrió un error al subir el archivo', 3500, 'red')
															}
														}
													)
												}
												const modal = findParentContext('Template.proyectoModal', this.template.find(`#${this.formId}`))
												modal.modalReady(false)
												modal.editAutoForm(false)
												Meteor.defer(() => {
													AutoForm._forceResetFormValues(this.formId)
												})
											}
										})
									}
								}
							)
						}
					}
				},
			},
			onSuccess (type, result) {
				Materialize.toast('Registro guardado con éxito', 2500, 'green')
			},
			onError (type, result) {},
		}
	),
	transformHook = function (hook, method, transform) {
		if (method.constructor !== Array) {
			const old = hook.before[method]
			hook.before[method] = function (doc) {
				let newDoc = transform.call(this, method, doc)
				return old.call(this, newDoc)
			}
		} else {
			__.forEach(method, (i, key) => {
				const old = hook.before[i]
				hook.before[i] = function (doc) {
					let newDoc = transform.call(this, i, doc)
					return old.call(this, newDoc)
				}
			})
		}
		return hook
	},
	transformHookNew = function (hook, method, transform) {
		__.forEach(method, (i, key) => {
			if (!i.method) {
                const old = hook[i.type]
				hook[i.type] = function (doc) {
					let newDoc = transform.call(this, i, doc, arguments[0], arguments[1])
					return old.call(this, newDoc)
				}
			} else {
				const old = hook[i.type][i.method]
				hook[i.type][i.method] = function (doc) {
					let newDoc = transform.call(this, i, doc, arguments[0], arguments[1])
					return old.call(this, newDoc)
				}
			}
		})
		return hook
	}
