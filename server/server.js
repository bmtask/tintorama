import { Collections } from "/lib/collections/schema"
/* Future */
Future = Npm.require('fibers/future');
/* Future */

import {Users} from "meteor-user-roles";

S3.config = {
    key: 'AKIAJAKAVLU3NGCEUQQQ',
    secret: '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',
    bucket: 'bmtdam',
    region: 'us-east-2' // Only needed if not "us-east-1" or "us-standard"
};

/**
 * Inicio de facebook login
 */
	Meteor.settings.facebook={
		appId:"172109233319431",
		secret:"729d926c25b7f377fb5ea313d8825878"
	}
	Meteor.settings.public={
	facebook: {
		permissions: [
			"basic_info",
			/*"user_interests",
			"user_activities",
			"read_friendlists"*/
		],
		profileFields: [
			"name",
			"email"
		]
	}
	}
/**
 * Fin de facebook login
 */

Meteor.startup(function() {
	if (Meteor.users.find({roles:["admin"]}).fetch().length === 0) {
		var userObj = {
			email:'admin@admin.com',
			password:'admin',
			profile:{name:'admin'}
		};
		var id = Accounts.createUser(userObj);
		Meteor.users.update(id,{$set:{roles:["admin"]}})
	}
	//Crear dias
	if (Collections.Dias.find().count() === 0) {
		const dias = [
			{dia: 'express', nombre: 'Servicio Express'},
			{dia: 'lunes', nombre: 'Lunes'},
			{dia: 'martes', nombre: 'Martes'},
			{dia: 'miercoles', nombre: 'Miércoles'},
			{dia: 'jueves', nombre: 'Jueves'},
			{dia: 'viernes', nombre: 'Viernes'},
			{dia: 'sabado', nombre: 'Sábado'},
			{dia: 'domingo', nombre: 'Domingo'}
		];
		for (let dia of dias) {
			Collections.Dias.insert(dia);
		}
	}
	// read environment variables from Meteor.settings
	if(Meteor.settings && Meteor.settings.env && _.isObject(Meteor.settings.env)) {
		for(var variableName in Meteor.settings.env) {
			process.env[variableName] = Meteor.settings.env[variableName];
		}
	}
	ServiceConfiguration.configurations.upsert(
	  { service: "facebook" },
	  {
	    $set: {
	      appId: "172109233319431",
	      loginStyle: "popup",
	      secret: "729d926c25b7f377fb5ea313d8825878"
	    }
	  }
	);

	ServiceConfiguration.configurations.upsert(
	  {service: "google"},
		{
			$set:{
			  service: "google",
			  clientId: "247359828918-2lvema730h4uglc5u3p054q0hbdsbqg5.apps.googleusercontent.com",
			  secret: "Lp0vRufxdmxPiIMcWS-6iQZu"
			}
		}
	);
});


process.env.MAIL_URL = "smtp://enviosMeteor%40develbmt.com:lirwvo2nnz74@mail.develbmt.com:25";

var verifyEmail = false;

Accounts.config({ sendVerificationEmail: verifyEmail });

Accounts.onCreateUser(function (options, user) {
	user.roles = ['user'];

	if(options.profile) {
		user.profile = options.profile;
	}


	return user;
});

Accounts.validateLoginAttempt(function(info) {

	if(!info.user) {
		throw new Meteor.Error(403, "Usuario no encontrado.");
	}
	if(!info.allowed) {
		throw new Meteor.Error(403, "Password incorrecto.");
	}
	if(info.user && Users.findOne(info.user._id).bloqueado) {
		throw new Meteor.Error(403, "Tu cuenta esta inhabilitada.");
	}
	// reject user without verified e-mail address
	if(verifyEmail && info.user && info.user.emails && info.user.emails.length && !info.user.emails[0].verified) {
		throw new Meteor.Error(499, "E-mail not verified.");
	}

	return true;
});

export const serverSessions = {}

Accounts.onLogin(function (info) {
	if (info.user.roles[0] === "liga") {
		serverSessions[info.connection.id] = {
			idLiga: info.user.idLiga
		}
	}
});

Meteor.onConnection(info => {
	info.onClose(() => {
		delete serverSessions[info.id]
	})
})

// Accounts.onResetPasswordLink(function(token){
//
// });

Accounts.urls.resetPassword = function (token) {
	return Meteor.absoluteUrl('reset_password/' + token);
};

Accounts.urls.verifyEmail = function (token) {
	return Meteor.absoluteUrl('verify_email/' + token);
};
