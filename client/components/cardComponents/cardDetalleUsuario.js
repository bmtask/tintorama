import { Collections } from "/lib/collections/schema"

Template.cardDetalleUsuario.onCreated(function () {
	const instance = this,
		data = instance.data
	instance.info = new ReactiveField()
	instance.subReady = new ReactiveField(false)
	instance.autorun(computation => {
		let sub = instance.subscribe('simplePublish', data.collection, { _id: data.id })
		if (sub.ready()) {
			instance.info(Collections[data.collection].findOne({ _id: data.id }))
			instance.subReady(true)
		}
	})
})
