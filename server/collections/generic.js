import { Collections } from "/lib/collections/schema"

const collectionHooks = {
	beforeInsert (userId, doc) {
		doc.createdAt = new Date()
		doc.createdBy = userId
		doc.modifiedAt = doc.createdAt
		doc.modifiedBy = doc.createdBy
	},
	beforeUpdate (userId, doc, fieldNames, modifier, options) {
		modifier.$set = modifier.$set || {}
		modifier.$set.modifiedAt = new Date()
		modifier.$set.modifiedBy = userId
	},
	beforeUpsert (userId, selector, modifier, options) {
		modifier.$set = modifier.$set || {}
		modifier.$set.modifiedAt = new Date()
		modifier.$set.modifiedBy = userId
	},
}

for (let key in Collections) {
	if (Collections.hasOwnProperty(key)) {
		Collections[key].before.insert(collectionHooks.beforeInsert)
		Collections[key].before.update(collectionHooks.beforeUpdate)
		Collections[key].before.upsert(collectionHooks.beforeUpsert)
	}
}
