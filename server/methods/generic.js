import { Schemas, Collections } from "/lib/collections/schema"
import { serverSessions } from "/server/server"
import { Accounts } from 'meteor/accounts-base'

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
	autoFormUpdateCategorias (doc, _id) {
		check(_id, String)
		check(doc, Object)
		let collection = doc.$set.collection,
			schema = doc.$set.schema,
			catActual = Collections.Categorias.findOne({_id:_id})
		delete doc.$set.collection
		delete doc.$set.schema
		check(doc, Schemas[schema])
		if (doc.$set.other) {
			__.assignIn(doc.$set, doc.$set.other)
			delete doc.$set.other
		}
		if (doc.$set.sigla != catActual.sigla) {
			let categorias = Collections.Categorias.find({}).fetch({})
			for (let cat of categorias) {
				if (doc.$set.sigla == cat.sigla) {
					doc.$set.sigla = false;
					throw new Meteor.Error('sigla-en-uso',"Las siglas ya estan en uso");
				}
			}
		}
		check(doc, Schemas[schema])
		if (Collections[collection].update({ _id }, doc)) {
			return _id
		}
	},
	setImage (collection, _id, imagen, key) {
        check(collection, String)
        check(_id, String)
        check(imagen, Object)
        check(key, String)
        return Collections[collection].update({ _id }, { $set: { [key]: imagen } })
  },
	setFile (collection, _id, file, key) {
			check(collection, String)
			check(_id, String)
			check(file, Object)
			check(key, String)
			const obj = {
					$set: {}
			}
			obj.$set[key] = file
			return Collections[collection].update({ _id }, obj)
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
	createNewUserAdrian (doc) {
		check(doc, Schemas[doc.schema])
		let usersAll = Meteor.users.find().fetch()
		userArray = usersAll.map(function(user){
			return user.username
		})
		if (userArray.indexOf(doc.username) == -1) {
			//El nombre de usuario no esta en la collection
			let newUser = Accounts.createUser({
					username		: doc.username,
					password	: doc.password,
					profile		: doc.profile,
					idSucursal : doc.idSucursal,
					idSucursal2 : doc.idSucursal2,
				}),
				updateDoc = {
					$set: {
						bloqueado			: false,
						roles				: [doc.setRole],
						idSucursal : doc.idSucursal,
						idSucursal2 : doc.idSucursal2,
						"emails.0.verified"	: true,
					},
				}
					__.assignIn(updateDoc.$set, doc.other)
					return Meteor.users.update({ _id: newUser }, updateDoc)
		} else {
			throw new Meteor.Error('usuario-en-uso',"Nombre de usuario en uso");
		}
	},
	autoFormUpdateAdrian (doc, _id) {
		let usersAll = Meteor.users.find().fetch()
		userArray = usersAll.map(function(user){
			return user.username
		})
		indexUsername = userArray.indexOf(doc.$set.username)
		previousName = Meteor.users.findOne(_id).username;
		if(doc.$set.password!==""){
			Accounts.setPassword(_id, doc.$set.password)
		}
		if (doc.$set.username == previousName) {
			//no hay probelma con hacer update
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
		} else {
			//el username no es igual al anterior
			if (indexUsername == -1) {
				//el username es nuevo, no hay problema con hacer update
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
			} else {
				throw new Meteor.Error('usuario-en-uso',"Nombre de usuario en uso");
			}
		}
	},
	// downloadExcel: function(params) {
	// 	check(params, Object)
    //     let col = params.col || '';
    //     let selector = params.selector || {};
    //     let joins = params.joins || {};
    //     let projection = params.projection || {};
    //     let agg = params.aggregate || [];
    //     let aggregate = [];
    //     //console.log(projection);

    //     if(joins){
    //         _.each(joins,function(v,k){
    //             aggregate.push({$lookup:_.pick(v,'from','localField','foreignField','as')});
    //             if(v.unwind){
    //                 aggregate.push({$unwind:{path:'$'+v.as,preserveNullAndEmptyArrays:true}});
    //             }
    //         });
    //     }
    //     if(!_.isEmpty(aggregate)||!_.isEmpty(agg)){
    //         aggregate.push({$match:selector});
    //         aggregate=aggregate.concat(agg);
    //         var collection = Collections[col].aggregate(aggregate);
    //         //ReactiveAggregate(this, col, agregate)
    //         //console.log(collection);
    //     }else{
    //         var collection = Collections[col].find(selector,projection).fetch();
    //     }
    //     //var collection = Collections[col].find(selector,projection).fetch();
    //     var heading = true; // Optional, defaults to true
    //     var delimiter = "," // Optional, defaults to ",";
    //     return exportcsv.exportToCSV(collection, heading, delimiter);
	// },
	// customExcel: function(collection) {
	// 	var heading = true; // Optional, defaults to true
	// 	var delimiter = "," // Optional, defaults to ",";
	// 	return exportcsv.exportToCSV(collection, heading, delimiter);
	// }
})
