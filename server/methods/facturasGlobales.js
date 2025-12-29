import { callMethod } from "/lib/utils/asyncMethod"
import atob from "atob";
import fs from 'fs'
import tmp from 'tmp'
import s3 from 's3'
import AWS from 'aws-sdk'
//import parseXML from 'xml-parse-from-string';
import {DOMParser} from 'xmldom';
import {facturacion,facturacionUrl,datosFacturacion} from '/server/keys/facturacionModerna.js'
import { Email } from 'meteor/email'
import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

var client = s3.createClient({
	s3Client: new AWS.S3({
		accessKeyId: process.env.S3_UPLOAD_KEY,
		secretAccessKey: process.env.S3_UPLOAD_SECRET,
		bucket: process.env.S3_UPLOAD_BUCKET,
		region: process.env.S3_UPLOAD_REGION,
	})
})

var Putter2 = function(){

}
function getHeaders (size, mime, permission) {
    return {
        'Content-Length': size,
        'Content-Type': mime,
        'x-amz-acl': permission
    };
}
Putter2.prototype.put=function(string, path, mime, permission){
	var buf = new Buffer(string, 'base64');
	let destinationPath = path
	tmp.file(function _tempFileCreated(err, path, fd, cleanupCallback) {
		if (err) throw err;
		//console.log('File: ', path);
		//console.log('Filedescriptor: ', fd);
		fs.writeFile(path, buf, function(err,success) {
			if(err) {
				console.log("err", err);
			} else {
				var params = {
					localFile: path,

					s3Params: {
						Bucket: "bmttintorama",
						Key: destinationPath,
						ACL: 'public-read'
					},
				};
				var uploader = client.uploadFile(params);
				uploader.on('error', function(err) {
					console.error("unable to upload:", err.stack);
				});
				uploader.on('progress', function() {
					console.log("progress", uploader.progressMd5Amount,
						uploader.progressAmount, uploader.progressTotal);
				});
				uploader.on('end', function() {
					console.log("done uploading");
					cleanupCallback();
				});
			}
		})
	});
	console.log(path);
}

Meteor.methods({
  'insertFacturaGlobal' (doc) {
    check(doc, Object)
		let idFacturaG = Collections.FacturasGlobales.insert(doc)
		return idFacturaG
	},
  'updateFacturaG'(docId,doc){
    check(docId, Object)
    check(doc, Object)
		Collections.FacturasGlobales.update(docId,doc);
		return docId;
	},
  'cancelarFacturaGlobal'(idFacturaG) {
    check(idFacturaG, String)
  		let currentPedido = Collections.FacturasGlobales.findOne(idFacturaG);
  		// Direccion y configuracion para el request de facturacionmoderna
  		//console.log(currentPedido.archivosFactura.facturaId);
  		var url = facturacionUrl;
  		let request = _.extend({
  			uuid: currentPedido.archivosFactura.facturaId,
  		},facturacion);
  		var args = {
  			request : request
  		};
  		/*var args = {
  			request : {
  				uuid: currentPedido.archivosFactura.facturaId,
  				//informacion de configuracion
  				emisorRFC: 'TCM970625MB1',
  				UserID: 'UsuarioPruebasWS',
  				UserPass: 'b9ec2afa3361a59af4b4d102d3f704eabdf097d4'
  			}
  		};*/
  		// Se usan modulos npm soap y putter
  		// Soap es para poder realizar request a servicios externos a travez de metodos pre contruidos
  		// Putter nos sirve para subir los archivos que regresa nuestro request de facturacionmoderna a s3 y convertirlos de base64
  		// a xml o pdf en el proceso
  		// Future junto con el metodo de metoer de wrapAsync nos ayudan a hacer una funcion o metodo syncrono para asi obligar a la rutina que
  		// se esta corriendo a esperar el valor o resultado de dicho metodo
  		let soap = Npm.require('soap'),
  			futFactura = new Future();
  		facturaCreateClient = Meteor.wrapAsync(soap.createClient)
  		facturaCreateClient(url, function(err, client) {
  			client.Timbrado_ManagerService.Timbrado_ManagerPort.requestCancelarCFDI(args, function(err, result) {
  				if (err) {
  					// console.log(err)
  					futFactura.return({
  						success:0,
  						error:err
  					})
  				}
  				else {
  					futFactura.return({
  						success:1,
  					})
  				}
  			})
  		})
  		let facturaResponse = futFactura.wait(),
  		updateObj = {}
      docId = {_id:idFacturaG}
  		if (facturaResponse.success) {
  			updateObj.$set = {}
  			updateObj.$push = {}

  			updateObj.$push.pastArchivosFactura={
  				pdfPath:currentPedido.archivosFactura.pdfPath,
  				xmlPath:currentPedido.archivosFactura.xmlPath,
  				facturaId:currentPedido.archivosFactura.facturaId
  			}

  			updateObj.$set.facturado = false
  			updateObj.$set.archivosFactura = {}

  			Meteor.call('updateFacturaG',docId,updateObj)

  			/// Tenemos que buscar la factura global que tenga el id correspondiente a la factura y que tenga su campo de facturado como true. Una vez identificado, cambiar el campo de facturado a false.
  			let facturaGlobalId = currentPedido.archivosFactura.facturaId
  			facturaObj = Collections.Facturas.findOne({"facturado":true, "facturaId":facturaGlobalId})
  			if(facturaObj){
  				idDoc = facturaObj._id
  				updateDoc = { "$set": { "facturado":false } }
  				Meteor.call('updateFactura',idDoc, updateDoc)
  			}
  		} else {
  			throw new Meteor.Error(facturaResponse.error)
  		}
  		return facturaResponse
	},
  'facturarFacturaGlobal'(idFacturaG,facturaInfo) {
    check(idFacturaG, String)
    check(facturaInfo, Object)
    let	IDsucursal = Collections.FacturasGlobales.findOne({_id:idFacturaG}).idSucursal,
			sucursal = Collections.Sucursales.findOne({_id:IDsucursal}),
			serie = Collections.Sucursales.findOne({_id:IDsucursal}).siglas,
			currentFactura = Collections.FacturasGlobales.findOne({_id:idFacturaG});

    let condicionesDePago='Contado'
  	let condicionesDePago2='PUE'
    let conceptoPago = {}
		if(!conceptoPago.clabe){
			conceptoPago.clabe="01"
		}

		// Se revisa que el pedido no este facturado y este completamente pagado para poder facturarlo; en caso de ser admin solo se revisa que tenga ese
		// rol y que el pedido no este facturado; Sino cumple con estas condiciones se truena el metodo
		if((!currentFactura.facturado)){
			// Se obtiene toda la informacion del pedido Actual para realizar obtener los conceptos requeridos al facturar
			// y construir el string requerido a enviar como request
			let numeral = Npm.require('numeral')
			subTotalRemision = numeral(facturaInfo.cantidad).format('0.00'),
			descuento = 0,
			cantidadFactura = numeral(facturaInfo.cantidad*1.16).format('0.00'),
			conceptosString = facturaInfo.concepto
      subTotalRemision = (parseFloat(subTotalRemision))
      cantidadFactura = (parseFloat(cantidadFactura))

			let folioFactura = null
			if(sucursal.contFacturasEmitidas === undefined){
				folioFactura=1;
			}else{
				if(isNaN(sucursal.contFacturasEmitidas)){
					folioFactura=1;
				}else{
					folioFactura = sucursal.contFacturasEmitidas + 1
				}
			}
			//String de layout a timbrar incluyendo la informacion del pedido y los strings contruidos
			var str = `[ComprobanteFiscalDigital]
      Version=3.3
			Serie=`+serie+`
      Folio=`+folioFactura+`
			Fecha=asignarFecha
      NoCertificado=
      CondicionesDePago=`+condicionesDePago+`
      SubTotal=`+subTotalRemision+`
			Descuento=`+descuento+`
			Moneda=MXN
			Total=`+cantidadFactura+`
			TipoDeComprobante=I
			MetodoPago=`+condicionesDePago2+`
			FormaPago=`+conceptoPago.clabe+`
			LugarExpedicion=`+sucursal.codigoPostal+`

			[DatosAdicionales]
      tipoDocumento=Factura
			plantillaPDF=clasic
			logotipo= `+datosFacturacion.logotipo+`
			observaciones=

			[Emisor]
			Rfc=`+sucursal.rfc+`
			Nombre=`+sucursal.razonSocial+`
			RegimenFiscal=601

			[Receptor]
      Rfc=`+facturaInfo.rfc+`
			Nombre=`+facturaInfo.nombre+`
			UsoCFDI=G01


			`+conceptosString;
      // console.log(str)


			// +impuestosString;
			// Se convierte el String a base64 para enviarlo
			var strBase = Buffer.from(str).toString('base64');

			// Direccion y configuracion para el request de facturacionmoderna
			var url = facturacionUrl;
			let request = _.extend({
				//informacion del layout a timprar codificado en base64
				text2CFDI: new Buffer(str).toString('base64'),
				//text2CFDI: str2,
				//configuracion fija
				generarCBB: true,
				generarTXT: true,
				generarPDF: true,
			},facturacion);
			var args = {
				request : request
			};
			// Se usan modulos npm soap y putter
			// Soap es para poder realizar request a servicios externos a travez de metodos pre contruidos
			// Putter nos sirve para subir los archivos que regresa nuestro request de facturacionmoderna a s3 y convertirlos de base64
			// a xml o pdf en el proceso
			// Future junto con el metodo de metoer de wrapAsync nos ayudan a hacer una funcion o metodo syncrono para asi obligar a la rutina que
			// se esta corriendo a esperar el valor o resultado de dicho metodo
			let soap = Npm.require('soap'),
			futFactura = new Future(),
			Putter = Npm.require('base64-string-s3'),
			options = { 
				key: process.env.S3_UPLOAD_KEY,
				secret: process.env.S3_UPLOAD_SECRET,
				bucket: process.env.S3_UPLOAD_BUCKET,
				region: process.env.S3_UPLOAD_REGION
			},
			putterXML = new Putter2(options),
			putterPDF = new Putter2(options)
			facturaCreateClient = Meteor.wrapAsync(soap.createClient)
			facturaCreateClient(url, function(err, client) {
				client.Timbrado_ManagerService.Timbrado_ManagerPort.requestTimbrarCFDI(args, function(err, result) {
					if (err) {
						// console.log(err)
						futFactura.return({
							success:0,
							error:err
						})
					}
					else {
						//sacar UUID
						let xml = result.return.xml.$value;
						let doc = new DOMParser().parseFromString(atob(xml));
						let UUID=doc.documentElement.getElementsByTagName("tfd:TimbreFiscalDigital")[0].getAttribute("UUID");

						putterXML.put(result.return.xml.$value,idFacturaG+'/'+UUID+'/factura.xml','text/xml','public-read')
						putterPDF.put(result.return.pdf.$value,idFacturaG+'/'+UUID+'/factura.pdf','application/pdf','public-read')
						futFactura.return({
							success:1,
							UUID:UUID,
              // pdf:result.return.pdf.$value,
							// xml:result.return.xml.$value
						})
					}
				})
			})
			// Por ultimo se hace el cambio en el pedido de que ya se hizo la factura y se guarda el url en donde estan
			// el pdf y xml
			let facturaResponse = futFactura.wait(),
			updateObj = {}
			updateObjSucursal = {}
			today = new Date()
			if (facturaResponse.success) {
				updateObj.$set = {}
				updateObj.$set.facturado = true
				updateObj.$set.archivosFactura = {}
				updateObj.$set.archivosFactura.fechaEmision = today
				updateObj.$set.archivosFactura.folioFactura = serie + folioFactura
				updateObj.$set.archivosFactura.pdfPath = 'https://bmttintorama.s3.us-east-2.amazonaws.com/'+idFacturaG+'/'+facturaResponse.UUID+'/factura.pdf'
				updateObj.$set.archivosFactura.xmlPath = 'https://bmttintorama.s3.us-east-2.amazonaws.com/'+idFacturaG+'/'+facturaResponse.UUID+'/factura.xml'
				updateObj.$set.archivosFactura.facturaId = facturaResponse.UUID;

				//objeto a insertar a la coleccion de Facturas
				let objNuevaFactura = {
					// "folio":pedido.folio,
					// "fechaEntrega":pedido.fechaEntrega,
					// "idCliente":pedido.idCliente,
          "folio":updateObj.$set.archivosFactura.folioFactura,
					"idSucursal":IDsucursal,
					// "estadoPedido":pedido.estado,
					"cantidad":cantidadFactura,
					"concepto":conceptosString,
					"facturado":true,
          "archivosFactura":{
  					"fechaEmision":updateObj.$set.archivosFactura.fechaEmision,
            "folioFactura":updateObj.$set.archivosFactura.folioFactura,
  					"pdfPath":updateObj.$set.archivosFactura.pdfPath,
  					"xmlPath":updateObj.$set.archivosFactura.xmlPath,
  					"facturaId":updateObj.$set.archivosFactura.facturaId
          }
				}

				//Si encuentra los sig campos, insertarlos en la coleccion de pedidos y de facturas
        if (facturaInfo.rfc) {
          updateObj.$set.archivosFactura.rfc = facturaInfo.rfc
  				objNuevaFactura.archivosFactura.rfc = facturaInfo.rfc
  		  }
  			if (facturaInfo.nombre) {
  				updateObj.$set.archivosFactura.nombre = facturaInfo.nombre
  				objNuevaFactura.archivosFactura.nombre = facturaInfo.nombre
  			}
  			if (facturaInfo.calle) {
  				updateObj.$set.archivosFactura.calle = facturaInfo.calle
  				objNuevaFactura.archivosFactura.calle = facturaInfo.calle
  			}
  			if (facturaInfo.numeroExterior) {
  				updateObj.$set.archivosFactura.numeroExterior = facturaInfo.numeroExterior
  				objNuevaFactura.archivosFactura.numeroExterior = facturaInfo.numeroExterior
  			}
  			if (facturaInfo.numeroInterior) {
  				updateObj.$set.archivosFactura.numeroInterior = facturaInfo.numeroInterior
  				objNuevaFactura.archivosFactura.numeroInterior = facturaInfo.numeroInterior
  			}
  			if (facturaInfo.colonia) {
  				updateObj.$set.archivosFactura.colonia = facturaInfo.colonia
  				objNuevaFactura.archivosFactura.colonia = facturaInfo.colonia
  			}
  			if (facturaInfo.municipio) {
  				updateObj.$set.archivosFactura.municipio = facturaInfo.municipio
  				objNuevaFactura.archivosFactura.municipio = facturaInfo.municipio
  			}
  			if (facturaInfo.estado) {
  				updateObj.$set.archivosFactura.estado = facturaInfo.estado
  				objNuevaFactura.archivosFactura.estado = facturaInfo.estado
  			}
  			if (facturaInfo.pais) {
  				updateObj.$set.archivosFactura.pais = facturaInfo.pais
  				objNuevaFactura.archivosFactura.pais = facturaInfo.pais
  			}
  			if (facturaInfo.codigoPostal) {
  				updateObj.$set.archivosFactura.codigoPostal = facturaInfo.codigoPostal
  				objNuevaFactura.archivosFactura.codigoPostal = facturaInfo.codigoPostal
  			}
  			if (facturaInfo.correo) {
  				updateObj.$set.archivosFactura.correo = facturaInfo.correo
  				objNuevaFactura.archivosFactura.correo = facturaInfo.correo
  			}

				Meteor.call('createFactura', objNuevaFactura, function(callError, callResult){
					if (callError) {
						console.log(callError)
					}
				})

        let docId = {_id:idFacturaG}
				Meteor.call('updateFacturaG',docId,updateObj)
				////////////////ENVIAR CORREO ///////////////////////
				if(facturaInfo.correo){
					try{
						// Meteor.call('sendEmail',{
						// 	to: facturaInfo.correo,
						// 	from: "contacto@ladivinata.mx",
						// 	subject: "Factura Generada",
						// 	text: "Buenas tardes, se le envía la factura solicitada",
						// 	attachments:[
						// 		// {   // use URL as an attachment
						// 		// 	filename: 'factura.pdf',
						// 		// 	content: facturaResponse.pdf,
						// 		// 	encoding: 'base64'
						// 		// },
						// 		// {   // use URL as an attachment
						// 		// 	filename: 'factura.xml',
						// 		// 	content: facturaResponse.xml,
						// 		// 	encoding: 'base64'
						// 		// },
						// 		{
						// 			fileName: 'factura.pdf',
						// 			filePath: updateObj.$set.archivosFactura.pdfPath
						// 		},
						// 		{
						// 			fileName: 'factura.xml',
						// 			filePath: updateObj.$set.archivosFactura.xmlPath
						// 		}
						// 	]
						// })
					}catch(e){
						console.log(e)
					}
				}
				///////////////////END CORREO//////////////////////////////////////////////
				//SUMAR AL CONTADOR UNA UNIDAD ////////////////////////////
				updateObjSucursal.$set = {}
				if(typeof sucursal.contFacturasEmitidas === 'undefined'){
					updateObjSucursal.$set.contFacturasEmitidas=1;
				}else{
					if(isNaN(sucursal.contFacturasEmitidas)){
						updateObjSucursal.$set.contFacturasEmitidas=1;
					}else{
						let cont = sucursal.contFacturasEmitidas+1;
						updateObjSucursal.$set.contFacturasEmitidas=cont;
					}
				}
				// console.log("sucursal: "+IDsucursal)
				// console.log(updateObjSucursal)
				Meteor.call('updateContFacturasSucursal',IDsucursal,updateObjSucursal)
				///////////////////END CONTADOR++///////////////////////////
			} else {
				throw new Meteor.Error(facturaResponse.error)
			}
			return facturaResponse
			// Gracias a todos...  por leer mis comments
		} else {
			throw new Meteor.Error('No eres Admin o el folio ya esta facturado')
		}
  },
  'cronJob_facturasGlobales'(){
    let today = moment(new Date())
    fechaMin = new Date(today.format("YYYY MM DD") + " 00:00:00 " + "GMT-0600")
    fechaMax = new Date(today.format("YYYY MM DD") + " 23:59:59 " + "GMT-0600")

    let currentPedido, pagosPedido, totalPagadoPedido, totalFacturado, totalGlobal, sucursalesTodas, cantidadFG

    sucursalesTodas = Collections.Sucursales.find().fetch()
    cantidadFG = 0
    totalFacturado = 0
    totalGlobal = 0
    totalPagadoPedido = 0
    for (let sucursal of sucursalesTodas) {	//Barremos por todas las sucursales
      let sucursalID = sucursal._id
      //// FACTURADOS
      //Buscamos los pedidos facturados el dia de hoy
      let pedidosFacturados = Collections.Remisiones.find({facturado:true, idSucursal:sucursalID, 'archivosFactura.fechaEmision':{$gt:fechaMin,$lt:fechaMax}}).fetch()
      arrayFoliosF = []
      for (let i = 0, max = pedidosFacturados.length; i < max; i++) {
        currentPedido = pedidosFacturados[i]._id
        //Buscamos los pagos realizados que se vinculen con el pedido actual
        pagosPedido = Collections.Pagos.find({idRemision:currentPedido}).fetch()
        for (let pago of pagosPedido) {	//Formamos el acumulado de los pagos
          totalPagadoPedido += pago.cantidad
        }

        totalPagadoPedido = +(totalPagadoPedido).toFixed(2)	//Limitamos el acumulado a 2 decimales
        // console.log("Facturado");
        // console.log(currentPedido);		//imprime el id del pedido
        // console.log(totalPagadoPedido);		//imprime la cantidad del pedido
        totalFacturado += totalPagadoPedido	//Guardamos el acumulado de los pagos de todas las iteraciones, para despues formar la factura global
        totalPagadoPedido = 0	//Refrescamos la variable para que guarde el acumulado de la proxima iteración
        //Agregamos los folios facturados al array para mostrarlo despues en la factura
        arrayFoliosF.push(pedidosFacturados[i].folio)
      }
      /////// TODOS LOS PEDIDOS
      //Buscamos los pedidos que corresponden a la sucursal actual
      let pedidosTodos = Collections.Remisiones.find({idSucursal:sucursalID}).fetch()
      arrayFoliosTodos = []
      for (let i = 0, max = pedidosTodos.length; i < max; i++) {
        currentPedido = pedidosTodos[i]._id
        // Buscamos los pagos que correspondan al pedido actual y que hayan sido ingresados el dia de hoy
        pagosPedido = Collections.Pagos.find({idRemision:currentPedido ,createdAt:{$gt:fechaMin, $lt:fechaMax}}).fetch()
        for (let pago of pagosPedido) {
          //formamos el acumulado de los pagos que corresponden al pedido acutual
          totalPagadoPedido += pago.cantidad
        }
        totalPagadoPedido = +(totalPagadoPedido).toFixed(2)	//limitamos la cantidad a dos decimales
        if (totalPagadoPedido > 0) {	//imprimimos sólo si el total del pedido es mayor a 0, pues los pedidos no se filtran por el dia actual.
          arrayFoliosTodos.push(pedidosTodos[i].folio)
          // console.log("No Facturado");
          // console.log(currentPedido);		//imprime el ID del pedido actual
          // console.log(totalPagadoPedido);		//imprime el total del pedido actual
        }
        //Guardamos el acumulado de los pagos de todas las iteraciones, para despues formar la factura global
        totalGlobal += totalPagadoPedido
        totalPagadoPedido = 0	//Refrescamos la variable para que guarde el acumulado de la proxima iteración
      }

      //Limitamos los totales de la sucursal a dos decimales
      totalFacturado = +(totalFacturado).toFixed(2)
      totalGlobal = +(totalGlobal).toFixed(2)
      cantidadFG = totalGlobal - totalFacturado	//restamos los totales para formar la factura global
      cantidadFG = cantidadFG/1.16

      console.log(totalFacturado + " Cantidad Facturada de " + sucursal.nombre);
      console.log(totalGlobal + " Cantidad Total de " + sucursal.nombre);
      console.log( cantidadFG + " Cantidad de Factura Global de  " + sucursal.nombre);
      //Refresacamos las variables para poder calcular los totales de la proxima iteracion de sucursal

      let stringFoliosFG = ""
      let stringFoliosTodos = ""
      let stringFoliosF = ""
      // Si hay folios que facturar, genera un string a partir del array
      if (arrayFoliosTodos.length > 0) {
        for (let i = 0, max = arrayFoliosTodos.length; i < max; i++) {
          stringFoliosTodos += arrayFoliosTodos[i]
          if (i == arrayFoliosTodos.length-1) {	//Revisa si es el ultimo elemento del FOR
          } else {
            //Si no lo es, agrega un espacio para acomodoar los folios
            stringFoliosTodos += " "
          }
        }
      }
      if (arrayFoliosF.length > 0) {
        for (let i = 0, max = arrayFoliosF.length; i < max; i++) {
          stringFoliosF += arrayFoliosF[i]
          if (i == arrayFoliosF.length-1) {	//Revisa si es el ultimo elemento del FOR
          } else {
            //Si no lo es, agrega un espacio para acomodoar los folios
            stringFoliosF += " "
          }
        }
      }

      if (arrayFoliosTodos.length > 0 || arrayFoliosF.length > 0) {
        //Si almenos hay una folio generado el dia actual
        stringFoliosFG = "Factura Global de los folios: ("+stringFoliosTodos+") - ("+stringFoliosF+")"
      } else {
        //Si no hay folios por facturar el dia actual, la factura global sera de 0 con el string de Factura Global
        stringFoliosFG = "Factura Global"
      }
      let currentConceptoString = `[Concepto#1]
      				Cantidad=1
      				ClaveProdServ=01010101
      				Unidad=PIEZA
      				ClaveUnidad=ACT
      				NoIdentificacion=NA
      				Descripcion=`+stringFoliosFG+`
      				ValorUnitario=`+numeral(cantidadFG).format('0.0000')+`
      				Descuento=0
      				Importe=`+numeral(cantidadFG).format('0.0000')+`

      				`
      let	claveImpuesto="002",
      currentTasa = numeral(0.16).format('0.000000'),
      impuesto = cantidadFG*currentTasa
      let totalTrasladado=impuesto,
      impuestoTrasladado="002",
      tasaTrasladado=currentTasa,
      importeTrasladado=numeral(impuesto).format("0.00"),
      tipoFactorTrasladado=`Tasa`
      currentConceptoString+=`Impuestos.Traslados.Base=[`+numeral(cantidadFG).format('0.0000')+`]
      				Impuestos.Traslados.Impuesto=[`+claveImpuesto+`]
      				Impuestos.Traslados.TipoFactor=[Tasa]
      				Impuestos.Traslados.TasaOCuota=[`+currentTasa+`]
      				Impuestos.Traslados.Importe=[`+numeral(impuesto).format('0.0000')+`]

      				`
      currentConceptoString += `[Traslados]
      				TotalImpuestosTrasladados=`+numeral(totalTrasladado).format("0.00")+`
      				Impuesto=[`+impuestoTrasladado+`]
      				TipoFactor=[`+tipoFactorTrasladado+`]
      				TasaOCuota=[`+tasaTrasladado+`]
      				Importe=[`+importeTrasladado+`]`
      let doc = {
      				idSucursal:sucursalID,
      				cantidad:cantidadFG,
      				concepto:currentConceptoString,
      				facturado:false
      }

      // let doc = {
      //   idSucursal:sucursalID,
      //   cantidad:cantidadFG,
      //   concepto:
      //   `[Concepto]
      //   cantidad|1
      //   unidad|NONE
      //   noIdentificacion|Factura Global
      //   descripcion|`+stringFoliosFG+`
      //   valorUnitario|`+cantidadFG+`
      //   descuento|0
      //   importe|`+cantidadFG,
      //   facturado:false
      // }

      Meteor.call('insertFacturaGlobal',doc, function(error,idResult){
        if (error) {
          console.log(error);
        } else{
          //CODIGO PARA FACTURAR LA FACTURA GLOBAL
          // let idFacturaG = idResult
          // facturaInfo = {}
          // facturaInfo.calle = "25 de Mayo"
          // facturaInfo.numero = "214"
          // facturaInfo.municipio = "Santa Catarina"
          // facturaInfo.estadoDomicilio = "Nuevo León"
          // facturaInfo.pais = 'México'
          // facturaInfo.codigoPostal = "66149"
          // facturaInfo.rfc = "XAXX010101000"
          // facturaInfo.nombre = "Vta al público global"
          // // facturaInfo.correo = "admon@ladivinata.mx"
          // facturaInfo.correo = "adrian.garcia@bmtask.com"
          // // facturaInfo.regFisc = "ASALARIADO"	NO SE OUCPA POR AHORA
          // facturaInfo.cantidad = doc.cantidad
          // facturaInfo.concepto = doc.concepto
          //
          // async function facturacion(){
          //   let result = await callMethod ('generarFacturaGlobal',idFacturaG,facturaInfo)
          //   if (result.success) {
          //     // instance.loading.set(false)
          //   }
          //   else{
          //     // instance.loading.set(false)
          //     console.log(result.error);
          //   }
          // }
          //
          // if (doc.cantidad == 0) {
          //   console.log("La factura global es de 0, por lo que no se factura");
          // } else {
          //   facturacion()
          // }

        } //END IF
      }); //END METEOR CALL
      totalFacturado = 0
      totalGlobal = 0
      cantidadFG = 0
    }// END LOOP Sucursales
  } //END METHOD
});
