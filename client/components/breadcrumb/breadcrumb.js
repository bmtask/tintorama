Template.breadcrumb.onCreated(function () {
	let instance = this,
		trails = {
			catalogoCursos: [],
			versionCursos: [
				'catalogoCursos',
			],

			testTabular: [],
			unidad: [
				'catalogoCursos',
				'versionCursos',
				'unidades'
			],
		}
	instance.crumb = new ReactiveVar()
	instance.crumb.set([])
	instance.autorun(function () {
		FlowRouter.watchPathChange()
		let current = FlowRouter.current(),
			params = current.params,
			route = current.route,
			crumbs = [],
			trail = trails[route.name]
		if (route.options.crumb) {
			for (let i = 0, max = trail.length; i < max; i++) {
				let _route = FlowRouter._routesMap[trail[i]],
				path = FlowRouter.path(_route.pathDef, params),
				crumbName = _route.options.crumbName
				crumbs.push({
					path,
					crumbName,
				})
			}
			crumbs.push({
				path: FlowRouter.path(route.pathDef, params),
				crumbName: route.options.crumbName,
			})
		}
		instance.crumb.set(crumbs)
	})
})

Template.breadcrumb.events({
	'click .js-crumb' (e, temp) {
		e.preventDefault()
		FlowRouter.go(e.currentTarget.getAttribute('rel'))
	},
})
