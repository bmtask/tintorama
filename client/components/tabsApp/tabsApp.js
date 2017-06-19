Template.tabsApp.onRendered(function () {
	const instance = this,
		nav = findOwnContext(document.querySelector('.js-app-nav-selector')) || null
	Meteor.defer(() => {
		instance.$('ul.app-tabs.tabs').tabs()
		removeExtraStyles ("tabsApp")
		let query = nav.currentTab()
		if (query) {
			instance.$('ul.app-tabs.tabs').tabs('select_tab', query)
		}
	})
})

Template.tabsApp.events({
	'click li.tab' (e, instance) {
		e.preventDefault()
		let hash = e.currentTarget.querySelector('a[href]').hash,
			tab = hash.replace(/#/g, ''),
			nav = findOwnContext(document.querySelector('.js-app-nav-selector')) || null
		if (nav) {
			nav.currentTab(tab)
		}
	},
})
