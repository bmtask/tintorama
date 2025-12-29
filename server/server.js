import { Collections } from "/lib/collections/schema"
/* Future */
Future = Npm.require('fibers/future');
/* Future */

import {Users} from "meteor-user-roles";

S3.config = {
    key: process.env.S3_UPLOAD_KEY,
    secret: process.env.S3_UPLOAD_SECRET,
    bucket: process.env.S3_UPLOAD_BUCKET,
    region: process.env.S3_UPLOAD_REGION // Only needed if not "us-east-1" or "us-standard"
};

/**
 * Inicio de facebook login
 */
	Meteor.settings.facebook={
		appId: process.env.FACEBOOK_APP_ID,
		secret: process.env.FACEBOOK_APP_SECRET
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
	Kadira.connect('XyoTyjWQo5ciSKSDp', 'd23c42bc-a825-439d-a52d-fc8fe5081849',{
		endpoint: "http://bmtkadira.tk:10001"
	});

	// SyncedCron.add({
	// 		name: 'Generar Facturas Globales',
	// 		schedule: function(parser) {
	// 			// parser is a later.parse object
	// 			// return parser.text('at 04:08 pm');
	// 			return parser.text('at 5:50 am');
	// 		},
	// 		job: function() {
	// 			Meteor.call('cronJob_facturasGlobales', (callError, callResult) => {
	// 				if (callError) {
	// 					console.log(callError)
	// 				}
	// 				if (callResult) {

	// 				}
	// 			}) // END METHOD
	// 		}//END JOB FUNCTION
	// })//END CRON JOB FACTURAS GLOBALES

  	// SyncedCron.start()

	let idSuc, idSer
	//Crear Admin
	if (Meteor.users.find({roles:["admin"]}).fetch().length === 0) {
		var userObj = {
			email:'admin@admin.com',
			password:'admin',
			profile:{name:'admin', apellido: 'admin'}
		};
		var id = Accounts.createUser(userObj);
		Meteor.users.update(id,{$set:{roles:["admin"]}})
	}
	//Crear Sucursal
	if (Collections.Sucursales.find().count() === 0) {
		const data = {
		    nombre : "Matriz Cd. Victoria",
		    telefono : 8112345678,
		    direccion : "Calle A 123",
		    matriz : true,
		    contrasena : "123456",
		    consecutivo : 32,
		    siglas : "MCV",
			maxRenglones : 5,
			logo : "tintorama"
		}
		idSuc = Collections.Sucursales.insert(data);
	}
	//Crear dias
	if (Collections.Dias.find().count() === 0) {
		const dias = [
			{dia: 0, nombre: 'Servicio Express'},
			{dia: 1, nombre: 'Lunes'},
			{dia: 2, nombre: 'Martes'},
			{dia: 3, nombre: 'Miércoles'},
			{dia: 4, nombre: 'Jueves'},
			{dia: 5, nombre: 'Viernes'},
			{dia: 6, nombre: 'Sábado'},
			{dia: 7, nombre: 'Domingo'}
		];
		for (let dia of dias) {
			Collections.Dias.insert(dia);
		}
	}
	//Crear tipos de pago standard
	if ( Collections.TiposDePago.find().count() === 0) {
		const tipos = [
			{ nombre: 'Efectivo', clave: '01' },
			{ nombre: 'Tarjeta Credito', clave: "04" },
			{ nombre: 'Tarjeta Debito', clave: "28" },
			{ nombre: 'Cheque', clave: "02" },
		];
		for (let tipo of tipos) {
			Collections.TiposDePago.insert(tipo)
		}
	}
	//Crear servicio de lavado y planchado (default)
	if (Collections.Servicios.find().count() === 0) {
		const servicio = {
			nombre: "Lavado y planchado",
			etiquetaRoja: false,
			porcentajeCobro: 1,
			dias: 2,
			siglas: "LP",
			defaultId: true
		}
		idSer = Collections.Servicios.insert(servicio)
	}
	// Crear Servicio Sucursal
	if (Collections.ServiciosSucursal.find().count() === 0) {
		const servicio = {
			idServicio: idSer,
			porcentajeCobro: 1,
			dias: 2,
			idSucursal: idSuc,
			bloqueado: false
		}
		Collections.ServiciosSucursal.insert(servicio)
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


// process.env.MAIL_URL = "smtp://enviosMeteor%40develbmt.com:lirwvo2nnz74@mail.develbmt.com:25";
process.env.MAIL_URL = "smtps://enviosMeteor%40develbmt.com:lirwvo2nnz74@mail.develbmt.com:465"
process.env.NODE_TLS_REJECT_UNAUTHORIZED = 0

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
