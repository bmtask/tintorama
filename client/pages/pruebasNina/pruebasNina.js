//INFO GATHERING
Template.pruebasNinaContent.onCreated(function () {
	const instance = this
	instance.tabInfo = new ReactiveField([
		{
			tabName: "detalle",
			tabId: "cosa1",
			selector: "",
			//True:Material - False:FontAwesome
			iconType: true,
			icon: "timer",
		},
		{
			tabName: "cronología",
			tabId: "cosa2",
			iconType: false,
			icon: "newspaper-o",
		},
		{
			tabName: "miau",
			tabId: "cosa3",
			iconType: false,
			icon: "futbol-o",
		},
	])
})

Template.pruebasNinaContent.onCreated(function () {
	const instance = this
	instance.tab1 = new ReactiveField([
		{
			tabName: "detalle",
			tabId: "cosa1",

		},
		{
			tabName: "cronología",
			tabId: "cosa2",
		},
		{
			tabName: "miau",
			tabId: "cosa3",
		},
	])
})

//TOAST
Template.pruebasNinaContent.events({
	'click .js-toast' (e, instance) {
		e.preventDefault()
		Materialize.toast('Toast Exitoso', 4000000, 'proyecto-toast-negative')
	},
})
