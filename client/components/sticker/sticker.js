Template.sticker.onRendered(function () {
	const instance = this
	Meteor.defer(() => {
		removeExtraStyles ("sticker")
	})
})
