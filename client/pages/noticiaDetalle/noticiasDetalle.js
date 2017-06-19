import { Collections } from "/lib/collections/schema"

Template.noticiasDetalle.onCreated(function () {
	const instance = this
	instance.scroll = new ReactiveVar(true)
	instance.noticia = new ReactiveVar()
	instance.autorun(computation => {
		let subNoticia = instance.subscribe('simplePublish', 'Noticias',{_id:FlowRouter.getParam('id')})
		if (subNoticia.ready()) {
			let noticia = Collections.Noticias.findOne(),
				navInstance = Blaze.getView(document.querySelector('.js-app-nav-selector')).templateInstance(),
				createdBySub = instance.subscribe('simplePublish', 'Users',{_id:noticia.createdBy}),
				subsTitle,
				collTitle
			noticia.createdAtTransform=moment(noticia.createdAt).format('MMMM D YYYY, h:mm a')
			if (createdBySub.ready()) {
				noticia.createdByName=Meteor.users.findOne(noticia.createdBy).profile.name
				instance.noticia.set(noticia)
			}

			if (noticia.equipo && noticia.equipo != 'default') {
				subsTitle = instance.subscribe('simplePublish', 'Users',{_id:noticia.equipo})
				collTitle = 'Meteor.users'

			}
			else if (noticia.division) {
				subsTitle = instance.subscribe('simplePublish', 'Divisiones',{_id:noticia.division})
				collTitle = 'Divisiones'
			}
			else {
				subsTitle = instance.subscribe('simplePublish', 'Ligas',{_id:noticia.liga})
				collTitle = 'Ligas'
			}
			if (subsTitle.ready()) {
				let title
				if (collTitle === 'Meteor.users') {
					title =Meteor.users.findOne(noticia.equipo).profile.name
				}
				else {
					title = Collections[collTitle].findOne().nombre
				}
				navInstance.customTitle.set(title)
			}


		}
	})
})

Template.noticiasDetalle.onRendered(function () {
	Meteor.defer(() => {
		$('.page-content').scrollTop(0)
		let instance = this,
		elem = document.querySelector('.page-content'),
		scroll = elem.scrollTop
		instance.postScroll = (e) => {
			if (elem.scrollTop > 56) {
				if (scroll < elem.scrollTop) {
					if (instance.scroll.get()) {
						$('.agr-nav-fixed').animate(
							{ 'top': '-=64px' },
							'slow'
						)
						instance.scroll.set(false)
					}
				} else {
					if (!instance.scroll.get()) {
						$('.agr-nav-fixed').animate(
							{ 'top': '+=64px' },
							'slow'
						)
						instance.scroll.set(true)
					}
				}
			}
			scroll = elem.scrollTop
		}


		elem.addEventListener('scroll', instance.postScroll)

	})
})

Template.noticiasDetalle.onDestroyed(function () {
	const instance = this
	document.querySelector('.page-content').removeEventListener('scroll', this.postScroll)
})

Template.noticiasDetalle.events({
	'click .js-back-nav' (e, instance) {
		e.preventDefault()
	},
})
