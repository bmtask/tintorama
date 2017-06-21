import { Schemas } from '/lib/collections/schema'

function getUserName(userObject){
	if(userObject.services.google){
		return userObject.services.google.name;
	}
	if(userObject.services.facebook){
		return userObject.services.facebook.name;
	}
	return userObject.profile.name;
}

function getUserEmail(userObject){
	if(userObject.services.google){
		return userObject.services.google.email;
	}
	if(userObject.services.facebook){
		return userObject.services.facebook.email;
	}
	return userObject.emails[0].address;
}

Meteor.methods({
	//Método para crear usuarios funcionario donde checamos contra el esquema
	// y le agregamos campos extra y mandamos email de verificación
	// createNewUser (doc) {
	// 	check(doc, Schemas.User)
	// 	let user = Accounts.createUser({
	// 		email: doc.email,
	// 		password: doc.password,
	// 		profile: doc.profile,
	// 	})
	// 	return Meteor.users.update(
	// 		{ _id: user },
	// 		{
	// 			$set: {
	// 				bloqueado: false,
	// 				roles: [doc.roles],
	// 				"emails.0.verified": true,
	// 			}
	// 		}
	// 	)
	// },
	createUserAdmin: function(doc){
		check(doc,Schemas.User);
		var newUser = Accounts.createUser({email:doc.email,password:doc.password,profile:doc.profile});
		return Meteor.users.update(
			{_id:newUser},{$set:{
				bloqueado:false,
				roles:['admin'],
				"emails.0.verified":true,
				identificador:Meteor.users.find().count()+1,
			}}
		);
	},
	createUserLiga: function(doc){
		check(doc,Schemas[doc.schema]);
		var newUser = Accounts.createUser({email:doc.email,password:doc.password,profile:doc.profile});
		return Meteor.users.update(
			{_id:newUser},{$set:{
				idLiga: doc.idLiga,
				bloqueado:false,
				roles:['liga'],
				"emails.0.verified":true,
				identificador:Meteor.users.find().count()+1,
			}}
		);
	},
	createUserEnLiga (doc) {
		check(doc, Schemas[doc.schema])
		let newUser = Accounts.createUser({
			email: doc.email,
			password: doc.password,
			profile: doc.profile,
		})
		return Meteor.users.update({ _id: newUser }, {
			$set: {
				idLiga: doc.idLiga,
				bloqueado: false,
				roles: ["liga"],
				"emails.0.verified":true,
				identificador: Meteor.users.find().count() + 1,
			},
		})
	},
	createUserEquipo (doc) {
		check(doc, Schemas[doc.schema])
		let newUser = Accounts.createUser({
			email: doc.email,
			password: doc.password,
			profile: doc.profile
		})
		let setUser = Meteor.users.update({ _id: newUser }, {
			$set: {
				idDivision: doc.idDivision,
				bloqueado: false,
				roles: ['equipo'],
				"emails.0.verified": true,
				identificador: Meteor.users.find().count() + 1,
				imagen: doc.imagen,
			},
		})
		if (setUser) {
			return newUser
		}
	},
	createUserClient: function(doc){
		check(doc,Schemas.User);
		var newUser = Accounts.createUser({email:doc.email,password:doc.password,profile:doc.profile});
		return Meteor.users.update(
			{_id:newUser},{$set:{
				bloqueado:false,
				roles:['usuario'],
				"emails.0.verified":true,
				identificador:Meteor.users.find().count()+1,
			}}
		);
	},
	deleteUser: function(userId){
		Meteor.users.update({_id:userId},{$set:{roles:["borrado"]}});
	},
	blockUser: function(userId){
		Meteor.users.update({_id:userId},{$set:{bloqueado:true}});
	},
	unblockUser: function(userId){
		Meteor.users.update({_id:userId},{$set:{bloqueado:false}});
	},
	updateUser: function(doc,docId){
		check(doc,Schemas.User);
		//Usamos un auxiliar para modificar el objeto de entrada
		var aux = doc['$set'];

		aux["emails.0.verified"]= true;
		//Sacamos el correo que vamos a borrar porque no respeta el esquema de accounts
		var email = aux.email;
		//Lo borramos
		delete aux.email;
		//Reasignamos la llave del set porque así se tiene que mandar al update
		doc['$set'] = aux;
		//Checamos que hubiera cambio de correo porque sino nos deja con los correos vacíos
		if(email!==Meteor.users.findOne({_id:docId}).emails[0].address){
			//Agregamos el nuevo correo primero
			Accounts.addEmail(docId,email);
			//Quitamos el correo viejo que teníamo
			Accounts.removeEmail(docId,Meteor.users.findOne({_id:docId}).emails[0].address);
		}
		//Hacemos un update de todos los demás campos mandados en la forma
		Meteor.users.update({_id:docId},doc);
	},
	'socialMediaUserReplaceContact' (user) {
		check(user,Object)
		var updateObj = {$set:{}}
		var email = getUserEmail(user)
		var name = getUserName(user)
		var id = user._id
		updateObj.$set.emails = []
		updateObj.$set.emails[0]= {address:email,verified:true}
		updateObj.$set.profile = {}
		updateObj.$set.profile.name = name
		updateObj.$set.roles=["usuario"];
		Meteor.users.update(id,updateObj)
	},

	agregarDivisionFavorita (userId,data) {
		check(userId, String)
		check(data,String)
		if (!Meteor.users.findOne(userId).favoritos||!Meteor.users.findOne(userId).favoritos.divisiones){
			Meteor.users.update(
				{_id:userId},
				{$push:{"favoritos.divisiones":data}}
			)
		} else {
			let indexDivision=Meteor.users.findOne(userId).favoritos.divisiones.indexOf(data)
			if (indexDivision!=-1) {
				Meteor.users.update(
					{_id:userId},
					{$pull:{"favoritos.divisiones":data}}
				)
			} else {
				Meteor.users.update(
					{_id:userId},
					{$push:{"favoritos.divisiones":data}}
				)
			}
		}
	},

	agregarEquipoFavorito (userId,data) {
		check(userId, String)
		check(data,String)
		if (!Meteor.users.findOne(userId).favoritos||!Meteor.users.findOne(userId).favoritos.equipos){
			Meteor.users.update(
				{_id:userId},
				{$push:{"favoritos.equipos":data}}
			)
		} else {
			let indexEquipo=Meteor.users.findOne(userId).favoritos.equipos.indexOf(data)
			if (indexEquipo!=-1) {
				Meteor.users.update(
					{_id:userId},
					{$pull:{"favoritos.equipos":data}}
				)
			} else {
				Meteor.users.update(
					{_id:userId},
					{$push:{"favoritos.equipos":data}}
				)
			}
		}
	},
})
