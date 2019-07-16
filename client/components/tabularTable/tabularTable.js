import { modalArray } from "meteor/bmt:bmt-simple-layout"
import { Collections, TabularTables } from "/lib/collections/schema"
import { downloadExcel } from '/client/lib/downloadExcel.js'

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

const tabularTable = (...args) => {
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
		if (ids[i]!== undefined) {
			if (!ids[i].hasOwnProperty('shrink')) {
				elem.parentElement.parentElement.classList.add('no-shrink')
			}
		}	//END IF  undefined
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
		if (ids[i] !== undefined) {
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
			if (ids[i].hasOwnProperty('addBtn')) {
				let id = i,
				elem = document.getElementById(id + '_wrapper').querySelector('.tabular-top-wrapper')
				Blaze.renderWithData(Template.tabularAddBtn, { eventSelector: ids[i].addBtn }, document.querySelector('#' + id + '_wrapper .tabular-top-wrapper'))
				if (ids[i].hasOwnProperty('hide') && ids[i].hide === 'all') {
					elem.classList.add('with-btn')
				}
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
			if(ids[i].hasOwnProperty('excelBtn')){
				let id = i,
					elem = document.getElementById(id + '_wrapper').querySelector('.tabular-top-wrapper'),
					eventSelector = ids[i].excelBtn || "genericExcelDownload"
				Blaze.renderWithData(Template.tabularExcelBtn, { eventSelector: eventSelector }, document.querySelector('#' + id + '_wrapper .tabular-top-wrapper'))
				if (ids[i].hasOwnProperty('hide') && ids[i].hide === 'all') {
					elem.classList.add('with-btn')
				}
			}
		}	//END IF undefined
	}
}

Template.tabularTable.events({
	'click .genericExcelDownload':function(e,instance){
		console.log('generic click')
		e.preventDefault()
		const tableID = $(e.target).parent().parent().parent().attr('id')
		downloadExcel(tableID)
	}
})

Template.tabularTable.onCreated(function () {
	const instance = this,
		data = instance.data,
		options = data.options || null
	Template.tabularTable.events({})
	instance.selector = new ReactiveField({})
	instance.dict = new ReactiveDict()
	if (data.tabularOptions) {
		const opts = data.tabularOptions
		if (opts.addBtn && options && options.modalOptions) {
			let key = `click .${opts.addBtn}`,
				modalOptions = (options.modalOptions.constructor !== Array) ? options.modalOptions : modalArray(options.modalOptions),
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
							FlowRouter.current().route.options[modalOptions.openReady].call(modal, modal)
						}
					},
					complete () {
						if (modalOptions.openComplete) {
							FlowRouter.current().route.options[modalOptions.openComplete].call(modal, modal)
						}
					},
				}, !modalOptions.openOptions ? {} : FlowRouter.current().route.options[modalOptions.openOptions].call(modal, modal)))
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
						return FlowRouter.current().route.options[i.name].call(context.data, e, context)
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
									FlowRouter.current().route.options[modal.data.options.openReady].call(modal, modal)
								}
							},
							complete () {
								if (modal.data.options.openComplete) {
									FlowRouter.current().route.options[modal.data.options.openComplete].call(modal, modal)
								}
							},
						}, !modal.data.options.openOptions ? {} : FlowRouter.current().route.options[modal.data.options.openOptions].call(modal, modal)))
						Meteor.defer(() => {
							modal.modalReady(true)
							if (i.edit) {
								modal.doc(Collections[modal.data.options.autoForm.collection].findOne({ _id: context.data.self._id }))
								modal.editAutoForm(true)
							}
						})
					}
				}
				__.assignIn(instance.view.template.__eventMaps[0], map)
			}
		}
		if (opts.functions) {
			const funcs = opts.functions
			Meteor.defer(() => {
				for (let i of funcs) {
					FlowRouter.current().route.options[i].call(instance)
				}
			})
		}
	}
})

Template.tabularTable.onRendered(function () {
	const instance = this,
		data = instance.data,
		tables = {}
	tables[data.id] = data.tabularOptions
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
				// instance.autorun(computation => {
				// 	instance[`tabularSub_${i}`] = instance.subscribe('simplePublish', i, {}, { fields: { _id: 1 } })
				// 	instance[`collection_${i}`](Collections[i].find().fetch())
				// 	if (instance[`tabularSub_${i}`].ready() && instance[`collection_${i}`]) {
				// 		instance.selector({ _id: "FAKE" })
				// 		Meteor.setTimeout(() => {
				// 			instance.selector({})
				// 		}, 50)
				// 	}
				// })
			}
		}
	})
	if (data.tabularOptions && data.tabularOptions.keyTable) {
		instance.currentCell = new ReactiveField(null)
		const opts = data.tabularOptions,
			options = __.get(opts, opts.keyTable),
			modal = findOwnContext(document.querySelector(`.${options.modal}`))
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
								FlowRouter.current().route.options[modal.data.options.openReady].call(modal, modal)
							}
						},
						complete () {
							if (modal.data.options.openComplete) {
								FlowRouter.current().route.options[modal.data.options.openComplete].call(modal, modal)
							}
						},
					}, !modal.data.options.openOptions ? {} : FlowRouter.current().route.options[modal.data.options.openOptions].call(modal, modal)))
					Meteor.defer(() => {
						modal.modalReady(true)
						if (options.edit) {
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
})