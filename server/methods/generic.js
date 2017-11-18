import { Schemas, Collections } from "/lib/collections/schema"
import { serverSessions } from "/server/server"

Meteor.methods({
	autoFormInsert (doc) {
		check(doc, Object)
		let collection = doc.collection,
			schema = doc.schema
		delete doc.collection
		delete doc.schema
		check(doc, Schemas[schema])
		if (doc.other) {
			__.assignIn(doc, doc.other)
			delete doc.other
		}
		return Collections[collection].insert(doc)
	},
	autoFormUpdate (doc, _id) {
		check(_id, String)
		check(doc, Object)
		let collection = doc.$set.collection,
			schema = doc.$set.schema
		delete doc.$set.collection
		delete doc.$set.schema
		check(doc, Schemas[schema])
		if (doc.$set.other) {
			__.assignIn(doc.$set, doc.$set.other)
			delete doc.$set.other
		}
		if (Collections[collection].update({ _id }, doc)) {
			return _id
		}
	},
	setImage (collection, _id, imagen) {
		check(collection, String)
		check(_id, String)
		check(imagen, Object)
		return Collections[collection].update({ _id }, { $set: { imagen } })
	},
	simpleData (collection, query, projection) {
		check(collection, String)
		check(query, Match.Optional(Object))
		check(projection, Match.Optional(Object))
		query = query || {}
		projection = projection || {}
		return Collections[collection].find(query, projection).fetch()
	},
	getServerSession (id, field) {
		check(id, String)
		check(field, String)
		return serverSessions[id][field]
	},
	simpleUpdate (_id, doc, collection) {
		check(_id, String)
		check(doc, Object)
		check(collection, String)
		return Collections[collection].update({ _id }, doc)
	},
	simpleDelete (_id, collection) {
		check(_id, String)
		check(collection, String)
		return Collections[collection].remove({ _id })
	},
	autoFormModifier (doc) {
		check(doc, Object)
		let collection = doc.collection,
			schema = doc.schema,
			modifier = doc.modifier
		delete doc.collection
		delete doc.schema
		delete doc.modifier
		check(doc, Schemas[schema])
	},
	createNewUser (doc) {
		check(doc, Schemas[doc.schema])
		let newUser = Accounts.createUser({
				username		: doc.username,
				password	: doc.password,
				profile		: doc.profile,
				idSucursal : doc.idSucursal,
			}),
			updateDoc = {
				$set: {
					bloqueado			: false,
					roles				: [doc.setRole],
					idSucursal : doc.idSucursal,
					"emails.0.verified"	: true,
				},
			}
		__.assignIn(updateDoc.$set, doc.other)
		return Meteor.users.update({ _id: newUser }, updateDoc)
	},
})
