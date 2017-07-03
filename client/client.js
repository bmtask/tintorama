import { Schemas, Collections } from "/lib/collections/schema"
import dtKeyTable from 'datatables.net-keytable'

Meteor.startup(function () {
	import { roleMap } from "/lib/router/router"
	autoNumeric = require('/node_modules/autonumeric/dist/autoNumeric.min')
	asColorPicker = require('jquery-asColorPicker')
	
	dtKeyTable(window, $)
	
	Template.registerHelper("getPageURI", () => {
		return encodeURIComponent(FlowRouter.url(FlowRouter.current().path))
	})
	Template.registerHelper('isAdmin', () => isAdmin())
	Template.registerHelper("isRole", role => isRole(role))
	Template.registerHelper('instance', () => Template.instance())
	Template.registerHelper('Session', () => Session)
	Template.registerHelper('user', () => Meteor.user())
	Template.registerHelper('isEquals', (variable, value) => variable === value)
	Template.registerHelper('isGreaterThan', (variable, value) => variable > value)
	Template.registerHelper('isLessThan', (variable, value) => variable < value)
	Template.registerHelper('isElse', (val1, val2) => (_.isEmpty(val1)) ? val2 : val1)
	Template.registerHelper('isTrue', (val1, val2) => (val1) ? [] : val2)
	Template.registerHelper('eachPosition', index => index + 1)
	Template.registerHelper('getCurrency', amount => numeral(amount).format('0,0.00'))
	Template.registerHelper('getNumber', amount => numeral(amount).value())
	Template.registerHelper('consoleLog', val => { console.log(val) })
	Template.registerHelper('getVar', (obj, name) => obj[name].get())
	Template.registerHelper('getDict', (obj, dict, name) => obj[dict].get(name))
	Template.registerHelper('getField', (obj, name) => obj[name]())
	Template.registerHelper('getProperty', (obj, name) => {
		if (name && name.split) {
			const arr = name.split('.')
			let result = obj
			for (let i of arr) {
				result = result[i]
			}
			return result
		}
	})
	Template.registerHelper('getCSSClass', klass => klass.replace(/\./g, ''))
	Template.registerHelper('and', (...args) => {
		args.pop()
		let val = true
		for (let i of args) {
			if (!i) {
				val = null
				break
			}
		}
		return val
	})
	Template.registerHelper('or', (...args) => {
		args.pop()
		let val = args.length
		for (let i of args) {
			if (!i) {
				val--
			}
		}
		return val > 0
	})
	Template.registerHelper('concatObject', (...args) => {
		args.pop()
		let obj = {}
		for (let i of args) {
			__.assignIn(obj, i)
		}
		return obj
	})
	Template.registerHelper('getLinks', () => {
		let role = (!Meteor.user()) ? null : Meteor.user().roles[0],
			routeDict = FlowRouter._routesMap
			userRoutes = [],
			logOut = {
				name: "Salir",
				route: "logout",
				iconType: false,
				icon: "sign-out",
				eventClass: "logout"
			}
		for (let route of roleMap) {
			if (route.roles.indexOf(role) !== -1 && route.sideNavDisp) {
				if (route.sideNavDisp.constructor !== Array || route.sideNavDisp.indexOf(role) !== -1) {
					let routeObj = {},
						currentRouteConfig = routeDict[route.route]
					if (currentRouteConfig && currentRouteConfig.hasOwnProperty('options')) {
						routeObj.name = currentRouteConfig.options.sideNavTitle
						routeObj.route = currentRouteConfig.name
						routeObj.iconType = currentRouteConfig.options.iconType
						routeObj.icon = currentRouteConfig.options.icon
						routeObj.eventClass = currentRouteConfig.options.eventClass
						routeObj.params = (!currentRouteConfig.options.params) ? false : currentRouteConfig.options.params
						userRoutes.push(routeObj)
					}
				}
			}
		}
		userRoutes.push(logOut)
		return userRoutes
	})
	Template.registerHelper('getType', (...args) => {
		args.pop()
		const type = args.length
		let instance
		for (let i of args) {
			if (i.constructor === Object) {
				instance = i
				args.splice(args.indexOf(i), 1)
				break
			}
		}
		switch (type) {
			case 2:
				if (instance[args[0]].constructor === Object) {
					return instance[args[0]].get()
				} else if (instance[args[0]].constructor === Function) {
					return instance[args[0]]()
				} else {
					return null
				}
			break;
			case 3:
				if (instance[args[0]].constructor === Object) {
					return instance[args[0]].get(args[1])
				} else {
					return null
				}
			break;
			default:
				return null
		}
	})
	Template.registerHelper('concatText', (text, src) => {
		text = text || ""
		if (!__.isEmpty(src)) {
			for (let i of src) {
				text += `, ${i}`
			}
		}
		return text
	})
	Template.registerHelper('concatString', (text, src) => {
		text = text || ""
		if (!__.isEmpty(src)) {
			for (let i of src) {
				text += `${i}`
			}
		}
		return text
	})
	Template.registerHelper('isArray', content => content && content.constructor === Array)
	Template.registerHelper('removeObjects', obj => (obj.constructor !== Object) ? false : __.omitBy(obj, __.isObject))
	Template.registerHelper('hasProperty', (obj, prop) => obj.hasOwnProperty(prop))
	Template.registerHelper('getMoment', (val, time) => !time ? val : moment(val).format(time))
	Template.registerHelper('routeParam', param => FlowRouter.getParam(param))
	Template.registerHelper('typeOf', (item, type) => {
		let val = false
		switch (type.toLowerCase()) {
			case "object":
				if (item.constructor === Object) {
					val = true
				}
			break;
			case "array":
				if (item.constructor === Array) {
					val = true
				}
			break;
			case "string":
				if (item.constructor === String) {
					val = true
				}
			break;
			case "number":
				if (item.constructor === Number) {
					val = true
				}
			break;
			case "function":
				if (item.constructor === Function) {
					val = true
				}
			break;
		}
		return val
	})

	// $.getScript('https://cdn.rawgit.com/chingyawhao/materialize-clockpicker/master/dist/js/materialize.clockpicker.js', function () {
	//     // script has loaded
	// });

	//Código para prender el debugger de Simple Schema
	SimpleSchema.debug = true;

	// Establecemos el helper schema en el proyecto
	Template.registerHelper("Schemas", Schemas);

	// Establecemos el helper collections en el proyecto
	Template.registerHelper("Collections", Collections);

	// Configuracion autoform para agarrar estilos de materialize
	AutoForm.setDefaultTemplate('materialize');

	$.extend($.fn.pickadate.defaults, {
		monthsFull: [ 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre' ],
		monthsShort: [ 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic' ],
		weekdaysFull: [ 'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado' ],
		weekdaysShort: [ 'Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb' ],
		today: 'Hoy',
		clear: 'Borrar',
		close: 'Cerrar',
		firstDay: 0,
		format: 'dd mmm!, yyyy',
		formatSubmit: 'yyyy/mm/dd',
		hiddenName: true,
		selectMonths: true,
		selectYears: 20,
		onSet (context) {
			if (typeof context.select !== 'undefined' && document.querySelector('.picker__holder')) {
				document.querySelector('.picker__holder').click()
			}
		},
	});

	// Placeholder de vacío en tablas
	$.extend(true, $.fn.dataTable.defaults, {
		language: {
			emptyTable: "Todavía no hay información disponible."
		}
	})

	$.fn.materialSelect = function (options) {
		let $select = $(this)
		$select.each(function (i, e) {
			const elem = findOwnContext(e)
			if (!elem.data.value) {
				e.value = ""
			} else {
				e.value = elem.data.value
			}
			$(e).material_select()
			$(e).bind('change', (ev) => {
				const el = ev.currentTarget.parentElement.querySelector('input.select-dropdown')
				if (!ev.currentTarget.parentElement.querySelector('input.select-dropdown.agr-input-color')) {
					el.classList.add('agr-input-color')
				}
			})
			if (options.label) {
				const label = e.getAttribute('select-label') || null
				if (label) {
					$(e).parent().attr('select-label', label)
					switch (options.labelPosition) {
						case "top":
							e.parentElement.classList.add('select-top-label')
						break
						case "left":
							e.parentElement.classList.add('select-left-label')
						break
					}
				}
			}
		})
	}

	inputEnter = (selector, e) => {
		if (13 === e.which) {
			e.preventDefault()
			document.querySelector(selector).click()
		}
	}

	imageReader = (input, elem) => {
		if (input.files && input.files[0]) {
			const reader = new FileReader()
			reader.onload = function (e) {
				elem.src = e.target.result
			}
			reader.readAsDataURL(input.files[0])
		}
	}

	findParentContext = (name, selector) => {
		let view = (selector instanceof Blaze.View) ? selector : Blaze.getView(selector)
		while (view.name !== name) {
			view = view.parentView
		}
		return view.templateInstance()
	}

	findOwnContext = selector => {
		let view = (selector instanceof Blaze.View) ? selector : Blaze.getView(selector)
		while (!view.hasOwnProperty('templateInstance')) {
			view = view.parentView
		}
		return view.templateInstance()
	}
	
	isAdmin = () => (Meteor.user().roles.indexOf('admin') !== -1) ? true : false
	isRole = role => (Meteor.user().roles.indexOf(role) !== -1) ? true : false

	removeExtraStyles = templateName => {
		if (document.querySelectorAll(`style[for="${templateName}"]`).length > 1) {
			const arr = document.querySelectorAll(`style[for="${templateName}"]`)
			for (let i = 1, max = arr.length; i < max; i++) {
				arr[i].parentElement.removeChild(arr[i])
			}
		}
	}
	
	isVisible = e => {
		return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length)
	}
	
	checkOverflow = el => {
		let curOverflow = el.style.overflow
		if (!curOverflow || curOverflow === "visible")
			el.style.overflow = "hidden";
		let isOverflowing = el.clientWidth < el.scrollWidth || el.clientHeight < el.scrollHeight
		el.style.overflow = curOverflow
		return isOverflowing
	}
	
	isElementInViewport = el => {
		//special bonus for those using jQuery
		if (typeof jQuery === "function" && el instanceof jQuery) {
			el = el[0];
		}
		const rect = el.getBoundingClientRect();
		return (
			rect.top >= 0 &&
			rect.left >= 0 &&
			rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && /*or $(window).height() */
			rect.right <= (window.innerWidth || document.documentElement.clientWidth) /*or $(window).width() */
		);
	}
})

FlowRouter.wait()

Tracker.autorun(function () {
	if (((!Meteor.userId()) || (Meteor.user() && Meteor.userId())) && !FlowRouter._initialized) {
		FlowRouter.initialize()
	}
})
