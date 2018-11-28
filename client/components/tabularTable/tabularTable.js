import { modalArray } from "meteor/bmt:bmt-simple-layout"
import { Collections, TabularTables } from "../../../lib/collections/schema"
import { tooltip } from "../tooltips/tooltips"

const tabularSetDate = (instance, id, column) => {
	let start = instance.dict.get(id + 'Start') || null,
		end = instance.dict.get(id + 'End') || null,
		selector = {}
	if (start) {
		start = moment(start.replace(/\//g, '-'))
	}
	if (end) {
		let dat = moment(end.replace(/\//g, '-')).add(1, 'd')
		end = dat
	}
	if (start && end) {
		if (start.isSame(end) || start.isBefore(end)) {
			selector[column] = {
				$gte: start._d,
				$lt: end._d
			}
		} else {
			Materialize.toast('Favor de seleccionar un rango adecuado de fechas', 2500, 'proyecto-toast-negative')
		}
	}
	if (start && !end) {
		selector[column] = {
			$gte: start._d
		}
	}
	if (!start && end) {
		selector[column] = {
			$lt: end._d
		}
	}
	instance.dict.set(id + 'Selector', selector)
	instance.dict.set(id + 'SearchDate', selector)
}

export const tabularTable = (...args) => {
	let instance, ids;
	if (args.length === 2) {
		if (args[0].firstNode) {
			[instance, ids] = args
		} else {
			[ids, instance] = args
		}
	} else {
		ids = args[0]
	}
	let keys = _.keys(ids)
	if (!document.querySelector('style[for="tabular"]')) {
		Blaze.render(Template.tabularStyles, document.querySelector('body'))
	}
	for (let i of keys) {
		let elem = document.getElementById(i + '_wrapper'),
			container = document.createElement('div'),
			top = document.createElement('div'),
			div = document.createElement('div'),
			divDate = document.createElement('div'),
			search = elem.querySelector('.dataTables_filter'),
			dtLength = elem.querySelector('.dataTables_length') || null,
			text = search.children[0].childNodes[0],
			opt = document.createElement('option'),
			lengthIcon = document.createElement('i')
		elem.parentElement.classList.add(`${i}`)
		container.classList.add('table-content-container')
		if (!ids[i].hasOwnProperty('shrink')) {
			elem.parentElement.parentElement.classList.add('no-shrink')
		}
		elem.insertBefore(container, document.getElementById(i))
		container.appendChild(document.getElementById(i))
		top.classList.add('tabular-top-wrapper')
		elem.insertBefore(top, container)
		div.classList.add('tabular-sub-wrapper')
		divDate.classList.add('tabular-sub-wrapper', 'tabular-date-wrapper')
		search.children[0].removeChild(text)
		let searchIcon = document.createElement('i')
		searchIcon.classList.add('material-icons')
		searchIcon.textContent = "search"
		search.children[0].insertBefore(searchIcon, search.children[0].children[0])
		search.children[0].children[1].setAttribute('placeholder', 'Buscar')
		opt.setAttribute('value', '')
		opt.setAttribute('disabled', '')
		opt.setAttribute('selected', '')
		opt.textContent = "Mostrar"
		if (dtLength) {
			elem.querySelector('.dataTables_length select').classList.add('browser-default')
			dtLength.children[0].removeChild(dtLength.children[0].childNodes[0])
			dtLength.children[0].removeChild(dtLength.children[0].childNodes[1])
			dtLength.querySelector('select').insertBefore(opt, dtLength.querySelector('select').children[0])
			dtLength.children[0].insertBefore(lengthIcon, dtLength.children[0].children[0])
		}
		lengthIcon.classList.add('material-icons')
		lengthIcon.textContent = "remove_red_eye"
		div.appendChild(search)
		if (dtLength) {
			div.appendChild(dtLength)
		}
		top.appendChild(div)
		top.appendChild(divDate)
		if (ids[i].hasOwnProperty('searchDate')) {
			if (typeof instance.tabularSetDate === 'undefined') {
				instance.tabularSetDate = tabularSetDate
				instance.dict.set(i + 'Selector', {})
			}
			let id = i,
				column = ids[id].searchDate,
				getData = time => {
					return {
						containerClass	: 'agr-proyecto-pickadate-tabular pickadate-container-' + time + '-' + id + ' agr-pickadate-tabular-' + time,
						inputClass		: 'pickadate-input-' + time + '-' + id,
						styleClass 		: 'agr-picker-proyecto-input',
						time,
					}
				},
				pickOptions = time => {
					return {
						onClose () {
							let date = this._hidden.value || null
							instance.dict.set(id + time, date)
							instance.tabularSetDate(instance, id, column)
						}
					}
				}
			Blaze.renderWithData(Template.tabularSetDate, getData ('start'), document.querySelector('#' + id + '_wrapper .tabular-date-wrapper'))
			$('.pickadate-input-start-' + id).pickadate(pickOptions ('Start'))
			document.querySelector('.pickadate-input-start-' + id).setAttribute('placeholder', 'Fecha Inicio')
			Blaze.renderWithData(Template.tabularSetDate, getData ('end'), document.querySelector('#' + id + '_wrapper .tabular-date-wrapper'))
			$('.pickadate-input-end-' + id).pickadate(pickOptions ('End'))
			document.querySelector('.pickadate-input-end-' + id).setAttribute('placeholder', 'Fecha Fin')
		}
		if (!ids[i].hasOwnProperty('filterBtn')) {
			if (ids[i].hasOwnProperty('addBtn') || ids[i].hasOwnProperty('customBtn')) {
				let id = i,
					elem = instance.find('.tabular-top-wrapper'),
					template = ids[i].addBtn ? "tabularAddBtn" : "tabularCustomBtn",
					btn = ids[i].addBtn ? "addBtn" : "customBtn",
					data = ids[i].addBtn ? { selector: ids[i].addBtn.selector } : ids[i].customBtn
				Blaze.renderWithData(Template[template], data, elem)
				if (ids[i].hasOwnProperty('hide') && ids[i].hide === 'all') {
					elem.classList.add('with-btn')
				}
			}
		} else {
			let id = i,
				elem = instance.find('.tabular-top-wrapper')
			Blaze.renderWithData(Template.tabularCustomBtn, __.assignIn({
				iconType	: true,
				icon		: "search",
			}, ids[i].filterBtn), elem)
			Meteor.defer(() => {
				tooltip(instance.find(`.${ids[i].filterBtn.selector}`), __.assignIn({
					animateFunction	: "scalein",
					color			: "charcoal",
					contentText		: "Filtrar Tabla",
					stickTo			: "left",
				}, ids[i].filterBtn.tooltip || {}))
			})
		}
		if (ids[i].hasOwnProperty('hide')) {
			let elem = document.getElementById(i + '_wrapper').querySelector('.tabular-top-wrapper')
			switch (ids[i].hide) {
				case "search":
					elem.querySelector('.dataTables_filter').remove()
					document.querySelector('#' + i + '_wrapper .table-content-container').classList.add('tabular-title-move')
				break;
				case "length":
					elem.querySelector('.dataTables_length').remove()
					document.querySelector('#' + i + '_wrapper .table-content-container').classList.add('tabular-title-move')
				break;
				case "all":
					for (let j of elem.querySelectorAll('.tabular-sub-wrapper')) {
						j.remove()
					}
					elem.classList.add('less-height')
				break;
			}
		}
		if (ids[i].hasOwnProperty('title')) {
			container.setAttribute('tabular-title', ids[i].title)
			if (ids[i].hasOwnProperty('hide') && ids[i].hide === "all") {
				document.querySelector('#' + i + '_wrapper .table-content-container').classList.add('tabular-title-move')
				document.getElementById(i).style.marginTop = "2rem"
			} else {
				document.querySelector('#' + i + '_wrapper .table-content-container').classList.add('tabular-title-move')
			}
		}
		if (ids[i].hasOwnProperty('moreBtns')) {
			const elem = document.createElement('div')
			elem.classList.add('tabular-top-wrapper-btns')
			top.parentElement.insertBefore(elem, top)
			for (let j of ids[i].moreBtns) {
				let data = j,
					opts = j.tooltip
				Blaze.renderWithData(Template.tabularTopBtns, j, elem)
				tooltip(instance.find(`.${j.target}`), __.assignIn({
					animateFunction	: "scalein",
					color			: "charcoal",
					contentText		: "Tooltip",
					stickTo			: "bottom",
				}, opts))
			}
		}
	}
}

Template.tabularTable.onCreated(function () {
	const instance = this,
		data = instance.data,
		options = data.options || null
	instance.view.template.__eventMaps[0] = {}
	instance.selector = new ReactiveField({})
	instance.reactiveSelector = new ReactiveField({})
	instance.fakeSelector = new ReactiveField({})
	instance.dict = new ReactiveDict()
	if (data.tabularOptions) {
		const opts = data.tabularOptions
		if ((opts.addBtn && options && options.modalOptions) || (opts.filterBtn && options && options.modalOptions)) {
			if (opts.filterBtn) {
				instance.fakeSelector({ _id: false })
			}
			let key = !opts.filterBtn ? `click .${opts.addBtn.selector}` : `click .${opts.filterBtn.selector}`,
				modalOptions = !opts.filterBtn ? (options.modalOptions.constructor !== Array) ? options.modalOptions : options.modalOptions[opts.addBtn.modal] : options.modalOptions.constructor !== Array ? options.modalOptions : options.modalOptions[opts.filterBtn.modal],
				map = {}
			map[key] = e => {
				e.preventDefault()
				const modal = findParentContext('Template.proyectoModal', document.querySelector(`.${modalOptions.selector}`))
				$(`.${modalOptions.selector}`).openModal(__.assignIn({
					dismissible: false,
					ready () {
						if (modalOptions.autoForm && modalOptions.autoForm.focus) {
							modal.find('.modal input, .modal textarea, .modal select').focus()
						}
						if (modalOptions.keyTable) {
							modal.find('.modal[tabindex]').focus()
						}
						if (modalOptions.openReady) {
							FlowRouter.current().route.options[modalOptions.openReady].call(modal)
						}
					},
					complete () {
						if (modalOptions.openComplete) {
							FlowRouter.current().route.options[modalOptions.openComplete].call(modal)
						}
					},
				}, !modalOptions.openOptions ? {} : FlowRouter.current().route.options[modalOptions.openOptions].call(modal)))
				Meteor.defer(() => {
					if (modal.keyTable) {
						const dt = $(`table#${data.id}`).DataTable()
						dt.keys.disable()
					}
					modal.editAutoForm(false)
					modal.modalReady(true)
				})
			}
			__.assignIn(instance.view.template.__eventMaps[0], map)
		}
		if (opts.events) {
			const evnts = opts.events
			for (let i of evnts) {
				let kye = (!i.event) ? `click .${i.selector}` : `${i.event}`,
					map = {}
				if (!i.modal) {
					map[kye] = e => {
						const context = findOwnContext(e.target)
						return FlowRouter.current().route.options[i.name].call(context.data, e, context, instance)
					}
				} else {
					map[kye] = e => {
						const context = findOwnContext(e.target),
							modal = findOwnContext(document.querySelector(`.${i.modal}`))
						modal.dataContext(context.data.self)
						$(`.${modal.data.options.selector}`).openModal(__.assignIn({
							dismissible: false,
							ready () {
								if (modal.data.options.autoForm && modal.data.options.autoForm.focus) {
									modal.find('.modal input, .modal textarea, .modal select').focus()
								}
								if (modal.data.options.keyTable) {
									modal.find('.modal[tabindex]').focus()
								}
								if (modal.data.options.openReady) {
									FlowRouter.current().route.options[modal.data.options.openReady].call(modal)
								}
							},
							complete () {
								if (modal.data.options.openComplete) {
									FlowRouter.current().route.options[modal.data.options.openComplete].call(modal)
								}
							},
						}, !modal.data.options.openOptions ? {} : FlowRouter.current().route.options[modal.data.options.openOptions].call(modal)))
						Meteor.defer(() => {
							modal.modalReady(true)
							if (i.edit) {
								const _id = context.data.self ? context.data.self._id : context.info()._id
								modal.doc(Collections[modal.data.options.autoForm.collection].findOne({ _id: _id }))
								modal.editAutoForm(true)
							}
						})
					}
				}
				__.assignIn(instance.view.template.__eventMaps[0], map)
			}
		}
		if (opts.checkbox) {
			instance.checkboxValues = new ReactiveField([])
			// let key = `change .js-tabular-checkbox`,
			// 	map = {}
			// map[key] = e => {
			// 	const context = findOwnContext(e.target),
			// 		values = instance.checkboxValues(),
			// 		val = e.target.checked
			// 	if (!val) {
			// 		values.splice(values.indexOf(context.data._id, 1))
			// 	} else {
			// 		values.push(context.data._id)
			// 	}
			// 	instance.checkboxValues(values)
			// }
			// __.assignIn(instance.view.template.__eventMaps[0], map)
		}
		if (opts.moreBtns) {
			for (let i of opts.moreBtns) {
				if (i.function) {
					let ky = `click .${i.target}`,
						map = {}
					map[ky] = e => {
						e.preventDefault()
						const context = findOwnContext(e.target)
						return FlowRouter.current().route.options[i.function].call(context.data, e, context, instance)
					}
					__.assignIn(instance.view.template.__eventMaps[0], map)
				}
			}
		}
		if (opts.functions) {
			const funcs = opts.functions
			for (let i of funcs) {
				FlowRouter.current().route.options[i].call(instance)
			}
		}
	}
})

Template.tabularTable.onRendered(function () {
	const instance = this,
		data = instance.data,
		options = data && data.tabularOptions,
		tables = {}
	tables[data.id] = options || {}
	Meteor.defer(() => {
		tabularTable(instance, tables)
		const table = findParentContext('Template.tabular', instance.find('table')),
			tableName = table.data.table.name,
			tableJoins = table.data.table.options.joins || null
		if (tableJoins) {
			let joins = tableJoins.map(i => i.from)
			joins = __.uniq(joins)
			for (let i of joins) {
				if (i === "users") {
					i = "Users"
				}
				instance[`collection_${i}`] = new ReactiveField(null)
				instance.autorun(computation => {
					instance[`tabularSub_${i}`] = instance.subscribe('simplePublish', i, {}, { fields: { _id: 1 } })
					instance[`collection_${i}`](Collections[i].find().fetch())
					if (instance[`tabularSub_${i}`].ready() && instance[`collection_${i}`]) {
						instance.reactiveSelector({ _id: false })
						Meteor.setTimeout(() => {
							instance.reactiveSelector({})
						}, 100)
					}
				})
			}
		}
	})
	if (options && options.keyTable) {
		instance.currentCell = new ReactiveField(null)
		const opts = __.get(options, options.keyTable),
			modal = findOwnContext(document.querySelector(`.${opts.modal}`))
		Meteor.defer(() => {
			modal.keyTable = new ReactiveField(true)
			const dt = $(`table#${data.id}`).DataTable()
			$(`table#${data.id}`).one('draw.dt', function () {
				if (!instance.currentCell() && dt.cell({ row: 0, column: 0 }).node()) {
					dt.cell({ row: 0, column: 0 }).focus()
					Meteor.defer(() => {
						dt.row(0).node().classList.add('keyTable-focus')
					})
				}
			})
			dt.on('key-focus', function (e, dataTable, cell, originalEvent) {
				instance.currentCell(cell.index())
				dataTable.row(cell.index().row).node().classList.add('keyTable-focus')
			}).on('key-blur', function (e, dataTable, cell, originalEvent) {
				dataTable.row(cell.index().row).node().classList.remove('keyTable-focus')
			}).on('key', function (e, dataTable, key, cell, originalEvent) {
				if (key === 13 && !document.querySelector('.modal.open')) {
					dataTable.keys.disable()
					const context = dataTable.row(cell.index().row).data()
					modal.dataContext(context)
					$(`.${modal.data.options.selector}`).openModal(__.assignIn({
						dismissible: false,
						ready () {
							if (modal.data.options && modal.data.options.autoForm && modal.data.options.autoForm.focus) {
								modal.find('.modal input, .modal textarea, .modal select').focus()
							}
							if (modal.data.options.openReady) {
								FlowRouter.current().route.options[modal.data.options.openReady].call(modal)
							}
						},
						complete () {
							if (modal.data.options.openComplete) {
								FlowRouter.current().route.options[modal.data.options.openComplete].call(modal)
							}
						},
					}, !modal.data.options.openOptions ? {} : FlowRouter.current().route.options[modal.data.options.openOptions].call(modal)))
					Meteor.defer(() => {
						modal.modalReady(true)
						if (opts.edit) {
							modal.doc(Collections[modal.data.options.autoForm.collection].findOne({ _id: context._id }))
							modal.editAutoForm(true)
						}
					})
				}
				if (key === 79 && !document.querySelector('.modal.open') && dataTable.context[0].oInit.path) {
					const path = dataTable.context[0].oInit.path,
						vars = {},
						name = path.name
					for (let i of path.vars) {
						vars[Object.keys(i)[0]] = dataTable.row(cell.index().row).data()[i[Object.keys(i)[0]]]
					}
					FlowRouter.go(name, vars)
				}
			})
		})
	}
	if (options && options.renderFunctions && options.renderFunctions.constructor === Array) {
		for (let i of options.renderFunctions) {
			FlowRouter.current().route.options[i].call(instance)
		}
	}
	if (options && options.hideColumns) {
		const columns = options.hideColumns,
			table = instance.$('table').DataTable()
		if (columns.constructor !== Array) {
			table.column(columns).visible(false)
		} else {
			for (let i of columns) {
				table.column(i).visible(false)
			}
		}
	}
})

Template.tabularTable.onDestroyed(function () {
	const instance = this
	if (instance.checkboxValues) {
		instance.checkboxValues([])
	}
})

Template.tabularCheckbox.onCreated(function () {
	const instance = this
	instance.checked = new ReactiveField()
})

Template.tabularCheckbox.onRendered(function () {
	const instance = this
	instance.tabular = findParentContext('Template.tabularTable', instance.firstNode.parentElement)
	if (instance.tabular) {
		instance.autorun(computation => {
			if (instance.tabular.checkboxValues()) {
				const arr = __.clone(instance.tabular.checkboxValues())
				if (arr.indexOf(instance.data.self._id) !== -1) {
					instance.find('input.js-tabular-checkbox').checked = true
				}
				computation.stop()
			}
		})
	}
})

Template.tabularCheckbox.events({
	'change input' (e, instance) {
		const vals = __.clone(instance.tabular.checkboxValues())
		if (vals.indexOf(this.self._id) !== -1) {
			vals.splice(vals.indexOf(this.self._id), 1)
		} else {
			vals.push(this.self._id)
		}
		instance.tabular.checkboxValues(vals)
	},
})
