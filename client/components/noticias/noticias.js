import { Collections } from "/lib/collections/schema"

let blogScroll = Session.get('blogScroll') || 0

function blogScrollSpy (e) {
	let view = window.innerHeight,
		load = document.querySelector('.js-blog-load')
	if (blogScroll < document.querySelector('.content-container').scrollTop && load) {
		if (view > load.getBoundingClientRect().top && Session.get('blogScrollActive')) {
			document.querySelector('.js-blog-load').click()
			Session.set('blogScrollActive', false)
		}
	} else {
		Session.set('blogScrollActive', true)
	}
	blogScroll = document.querySelector('.content-container').scrollTop
}

function removeBlogScrollSpy () {
	document.querySelector('.js-blog-loading').classList.add('out-of-here')
	if(document.querySelector('.content-container')){
		document.querySelector('.content-container').removeEventListener('scroll', blogScrollSpy)
	}
}

function addBlogScrollSpy () {
	document.querySelector('.js-blog-loading').classList.remove('out-of-here')
	document.querySelector('.content-container').addEventListener('scroll', blogScrollSpy)
}

Template.blogContent.onCreated(function () {
	let instance = this,
		limit = Session.get('blogLimit') || 5
	instance.loaded = new ReactiveVar(0)
	instance.limit = new ReactiveVar(limit)
	instance.search = new ReactiveVar()
	instance.noticias = new ReactiveVar()
	instance.morePosts = new ReactiveVar()
	instance.autorun(function () {
		let limit = instance.limit.get(),
			query = instance.data.parent[instance.data.reactVarName].get() || {},
			subscription = instance.subscribe('blogScroll', limit, query),
			ligasSub = instance.subscribe('simplePublish', 'Ligas'),
			divisionesSub = instance.subscribe('simplePublish', 'Divisiones'),
			equiposSub = instance.subscribe('simplePublish', "Users", { roles: { $in: ["equipo"] } })
		if (instance.subscriptionsReady()) {
			let noticias = Collections.Noticias.find({}, { limit, sort: { createdAt: -1 } }).fetch(),
				noticiasArray=[]
			for (let i of noticias) {
				i.fechaFormateada=moment(i.createdAt).format('MMMM D YYYY, h:mm a')
				i.subtitleString=Collections.Ligas.findOne(i.liga).nombre+' / '+Collections.Divisiones.findOne(i.division).nombre;
				if (i.equipo != 'default') {
					i.subtitleString+=' / ' + Meteor.users.findOne(i.equipo).profile.name
				}
				noticiasArray.push(i)
			}
			instance.loaded.set(limit)
			instance.noticias.set(noticiasArray)
			instance.morePosts.set(instance.noticias.get().length >= limit)
		}
	})
	$('.content-container').animate(
		{ scrollTop: Session.get('blogScroll') }
	)
})

Template.blogContent.onRendered(function () {
	document.querySelector('.content-container').addEventListener('scroll', blogScrollSpy)
	if (document.querySelector('.js-app-menu')) {
		document.querySelector('.js-app-menu').addEventListener('click', removeBlogScrollSpy)
	}
	// document.querySelector('.js-app-search-close').addEventListener('click', addBlogScrollSpy)
})

Template.blogContent.onDestroyed(function () {
	if(document.querySelector('.content-container')){
		document.querySelector('.content-container').removeEventListener('scroll', blogScrollSpy)
	}
})

Template.blogContent.events({
	'click .js-blog-post' (e, temp) {
		e.preventDefault()
		Session.set('blogScroll', document.querySelector('.content-container').scrollTop)
		Session.set('blogLimit', temp.limit.get())
		FlowRouter.go('detalleNoticiaApp', {id:e.currentTarget.id})
	},
	'click .js-blog-load' (e, temp) {
		e.preventDefault()
		let limit = temp.limit.get()
		limit += 5
		temp.limit.set(limit)
	},
})
