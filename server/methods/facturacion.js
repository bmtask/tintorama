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

const facturasEmail = 'facturastintoramas@gmail.com'

var client = s3.createClient({
	s3Client: new AWS.S3({
		accessKeyId: ProcessingInstruction.env.S3_UPLOAD_KEY,
		secretAccessKey: ProcessingInstruction.env.S3_UPLOAD_SECRET,
		bucket: ProcessingInstruction.env.S3_UPLOAD_BUCKET,
		region: ProcessingInstruction.env.S3_UPLOAD_REGION,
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

function toFixed(num, fixed) {
    var re = new RegExp('^-?\\d+(?:\.\\d{0,' + (fixed || -1) + '})?');
    return Number(num.toString().match(re)[0]);
}

Meteor.methods({
	'createFactura' (doc) {
		check(doc, Schemas.Factura)
		let idFactura = Collections.Facturas.insert(doc)
		return idFactura;
	},
	'updateFactura' (idFactura,doc){
    	check(idFactura, String)
    	check(doc, Object)
		Collections.Facturas.update(idFactura,doc);
		return idFactura;
	},
	'updatePedido'(docId,doc){
		check(docId, String)
		check(doc, Object)
		Collections.Remisiones.update(docId,doc);
		return docId;
	},
	sendEmail(params) {
		// Make sure that all arguments are strings.
		check(params,Object)
		// Let other method calls from the same client start running, without
		// waiting for the email sending to complete.
		this.unblock();
		Email.send(params);
	},
	'updateContFacturasSucursal'(docId,doc){
		check(docId,String);
		check(doc,Object);
		Collections.Sucursales.update(docId,doc);
		return docId;
	},
	// Metodo en el que se solicita factura a servicio Externo
	'facturarPedido'(idRemision, facturaInfo) {
		check (idRemision, String)
		check (facturaInfo, Object)
		let prendasRemision = Collections.PrendasRemision.find({idRemision}).fetch(),
			pagosRemision = Collections.Pagos.find({idRemision}).fetch(),
			totalPagos = 0,
			remision = Collections.Remisiones.findOne(idRemision)
			totalProductos = remision.total,
			idSucursal = remision.idSucursal
			sucursal = Collections.Sucursales.findOne(idSucursal)
			serie = sucursal.siglas,
			sucursalInfo = false

		if(sucursal.rfc&&sucursal.codigoPostal&&sucursal.razonSocial){
			sucursalInfo = true
		}

		let condicionesDePago='Contado',
			clavePago="01"
		
		if(remision&&remision.metodoPago){
			condicionesDePago2 = remision.metodoPago
		}else{
			condicionesDePago2 = 'PUE'
		}
		//console.log(serie);

		// for (let producto of productosPedido) {
		// 	totalProductos += producto.total
		// }
		for (let pago of pagosRemision) {
			totalPagos += pago.cantidad
			if(pago.clave){
				clavePago=pago.clave
			}
		}
		// Se revisa que el pedido no este facturado y este completamente pagado para poder facturarlo; en caso de ser admin solo se revisa que tenga ese
		// rol y que el pedido no este facturado; Sino cumple con estas condiciones se truena el metodo
		if((totalProductos === totalPagos && !remision.facturado) || (Meteor.user().roles.indexOf("admin")!=-1 && !remision.facturado)){
			if(sucursalInfo){
				// Se obtiene toda la informacion del pedido Actual para realizar obtener los conceptos requeridos al facturar
				// y construir el string requerido a enviar como request
				let currentRemision = Collections.Remisiones.findOne(idRemision),
				prendasRemision = Collections.PrendasRemision.find({idRemision}).fetch(),
				numeral = Npm.require('numeral')
				subTotalRemision = 0,
				// descuento = 0,
				totalRemision = 0,
				impuestos = { 'IVA': {tasa: '16.00', importe: 0, impuesto: "002"} },
				conceptosString = ``,
				supuestoTotal = 0,
				prodCont=1,
				totalImpuesto=0
				// Se barre atravez de los ProductoExistencias de nuestro pedido para obtener subtotales, impuestos ,totales y cantidades
				// A la par que se obtiene la informacion vamos construyendo el string de conceptos por producto
				for (let producto of prendasRemision) {
					let currentProducto = Collections.Prendas.findOne(producto.idPrenda),
					subtotalProducto = (producto.importe)/1.16,
					// totalProducto =  +((producto.importe).toFixed(2)),
					totalProducto =  +(producto.importe),
					subtotalDescuento = subtotalProducto
					impuestos['IVA'].importe += +(totalProducto - subtotalProducto)
					if(producto.descuento){
						subtotalDescuento = subtotalProducto - (producto.descuento/1.16)
					}

					// if (currentRemision.descuento) {
					// 	descuento += +((producto.descuento).toFixed(2))
					// }

					// currentConceptoString = `[Concepto]
					// cantidad|`+producto.cantidad+`
					// unidad|PIEZA
					// noIdentificacion|`+currentProducto.clave+`
					// descripcion|`+currentProducto.nombre+`
					// valorUnitario|`+numeral((producto.importe/producto.cantidad)/1.16).format('0.00')+`
					// descuento|`+numeral(producto.descuento).format('0.00')+`
					// importe|`+numeral(subtotalProducto).format('0.00')+`

					// `
					currentConceptoString = `[Concepto#`+prodCont+`]
					Cantidad=`+producto.cantidad+`
					ClaveProdServ=91111503
					Unidad=PIEZA
					ClaveUnidad=H87
					NoIdentificacion=`+currentProducto.clave+`
					Descripcion=`+currentProducto.nombre+`
					ValorUnitario=`+numeral((producto.importe/producto.cantidad)/1.16).format('0.0000')+`
					Descuento=`+numeral(producto.descuento).format('0.0000')+`
					Importe=`+numeral(subtotalProducto).format('0.0000')+`

					`
					currentConceptoString+=`Impuestos.Traslados.Base=[`+numeral(subtotalDescuento).format('0.0000')+`]
					Impuestos.Traslados.Impuesto=[002]
					Impuestos.Traslados.TipoFactor=[Tasa]
					Impuestos.Traslados.TasaOCuota=[0.160000]
					Impuestos.Traslados.Importe=[`+numeral(subtotalDescuento*0.16).format('0.0000')+`]

					`

					// subTotalRemision += +((subtotalProducto).toFixed(2))
					// totalRemision += +((totalProducto).toFixed(2))
					subTotalRemision += +(subtotalProducto)
					totalRemision += +(totalProducto)
					conceptosString += currentConceptoString
					prodCont++
				}
				if (remision.descuento!=0) {
					totalRemision -= remision.descuento
					impuestos['IVA'].importe -= ((remision.descuento/1.16)*.16)
				}
				if (remision.cargo!=0) {
					// currentConceptoString = `[Concepto]
					// cantidad|`+1+`
					// unidad|PIEZA
					// noIdentificacion|`+"CE"+`
					// descripcion|`+"Cargo Extra"+`
					// valorUnitario|`+numeral(remision.cargo / 1.16).format('0.00')+`
					// descuento|`+0+`
					// importe|`+numeral(remision.cargo / 1.16).format('0.00')+`

					// `
					currentConceptoString = `[Concepto#`+prodCont+`]
					Cantidad=1
					ClaveProdServ=91111503
					Unidad=PIEZA
					ClaveUnidad=H87
					NoIdentificacion=CE
					Descripcion=Cargo Extra
					ValorUnitario=`+numeral(remision.cargo / 1.16).format('0.0000')+`
					Descuento=0
					Importe=`+numeral(remision.cargo / 1.16).format('0.0000')+`

					`
					currentConceptoString+=`Impuestos.Traslados.Base=[`+numeral(subtotalDescuento).format('0.0000')+`]
					Impuestos.Traslados.Impuesto=[002]
					Impuestos.Traslados.TipoFactor=[Tasa]
					Impuestos.Traslados.TasaOCuota=[0.160000]
					Impuestos.Traslados.Importe=[`+numeral(subtotalDescuento*0.16).format('0.0000')+`]

					`
					conceptosString += currentConceptoString
					subTotalRemision += remision.cargo/1.16
					totalRemision += +remision.cargo
					impuestos['IVA'].importe += ((remision.cargo/1.16)*.16)
				}
				subTotalRemision = +((subTotalRemision).toFixed(2))
				totalRemision = +((totalRemision).toFixed(2))
				// subTotalRemision = toFixed(subTotalRemision,2)
				// totalRemision = toFixed(totalRemision,2)
				let totaldescuento = toFixed(remision.descuento/1.16,2)
				// console.log(subTotalPedido);
				// Bloque para construir el string de impuestos
				// Se barre a travez del objeto construido y se divide por tipo de impuesto que se tiene
				let impuestosString = ``,
					totalTrasladado=0,
					totalRetenido=0,
					impuestoTrasladado=``,
					tasaTrasladado=``,
					importeTrasladado=``,
					tipoFactorTrasladado=``
				for (let impuesto in impuestos) {
					if (impuestos.hasOwnProperty(impuesto)) {
						// let currentImporte = impuestos[impuesto].importe,
						// currentTasa = impuestos[impuesto].tasa,
						// currentImpuestoString = `[ImpuestoTrasladado]
						// impuesto|`+impuesto+`
						// importe|`+numeral(currentImporte).format('0.00')+`
						// tasa|`+currentTasa+`

						// `
						let currentImporte = impuestos[impuesto].importe,
						currentTasa = impuestos[impuesto].tasa

						// totalTrasladado+=impuestos[impuesto].importe
						totalTrasladado = numeral(totalTrasladado).add(impuestos[impuesto].importe).format('0.00')
						if(impuestoTrasladado!==''){
							impuestoTrasladado+=','+impuestos[impuesto].impuesto
							tipoFactorTrasladado+=','+'Tasa'
						}else{
							impuestoTrasladado+=impuestos[impuesto].impuesto
							tipoFactorTrasladado+='Tasa'
						}
						if(tasaTrasladado!==''){
							tasaTrasladado+=','+numeral(currentTasa/100).format('0.000000')
						}else{
							tasaTrasladado+=numeral(currentTasa/100).format('0.000000')
						}
						if(importeTrasladado!==''){
							importeTrasladado+=','+numeral(currentImporte).format('0.00')
							// importeTrasladado+=','+toFixed(currentImporte,2)
						}else{
							importeTrasladado+=numeral(currentImporte).format('0.00')
							// importeTrasladado+=toFixed(currentImporte,2)
						}

						if(impuestos[impuesto].impuesto=="003"){
							// totalRetenido=numeral(currentImporte).format('0.00')
						}


						// impuestosString += currentImpuestoString
					}
				}
				let currentImpuestoString = ``
				currentImpuestoString += `[Traslados]
				TotalImpuestosTrasladados=`+toFixed(totalTrasladado,2)+`
				Impuesto=[`+impuestoTrasladado+`]
				TipoFactor=[`+tipoFactorTrasladado+`]
				TasaOCuota=[`+tasaTrasladado+`]
				Importe=[`+importeTrasladado+`]

				`
				impuestosString += currentImpuestoString

				/////////
				let folioFactura = null
				if(typeof sucursal.contFacturasEmitidas === 'undefined'){
						folioFactura=1;
				}else{
					if(isNaN(sucursal.contFacturasEmitidas)){
						folioFactura=1;
					}else{
						folioFactura = sucursal.contFacturasEmitidas + 1
					}
				}
				////////

				//String de layout a timbrar incluyendo la informacion del pedido y los strings contruidos
				var str = `[ComprobanteFiscalDigital]
				Version=3.3
				Serie=`+serie+`
				Folio=`+folioFactura+`
				Fecha=asignarFecha
				NoCertificado=
				CondicionesDePago=`+condicionesDePago+`
				SubTotal=`+subTotalRemision+`
				Descuento=`+totaldescuento+`
				Moneda=MXN
				Total=`+totalRemision+`
				TipoDeComprobante=I
				MetodoPago=`+condicionesDePago2+`
				FormaPago=`+clavePago+`
				LugarExpedicion=`+sucursal.codigoPostal+`

				[DatosAdicionales]
				tipoDocumento=Factura
				plantillaPDF=clasic
				logotipo= `+datosFacturacion.logotipo+`
				observaciones=Folio: `+remision.folio+`

				[Emisor]
				Rfc=`+sucursal.rfc+`
				Nombre=`+sucursal.razonSocial+`
				RegimenFiscal=601

				[Receptor]
				Rfc=`+facturaInfo.rfc+`
				Nombre=`+facturaInfo.nombre+`
				UsoCFDI=`+facturaInfo.cfdi+`


				`+conceptosString+`

				`+impuestosString;
				console.log(str);
				// Se convierte el String a base64 para enviarlo
				var strBase = Buffer.from(str).toString('base64');

				// Direccion y configuracion para el request de facturacionmoderna
				facturacion.emisorRFC = sucursal.rfc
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

							putterXML.put(result.return.xml.$value,idRemision+'/'+UUID+'/factura.xml','text/xml','public-read')
							putterPDF.put(result.return.pdf.$value,idRemision+'/'+UUID+'/factura.pdf','application/pdf','public-read')
							futFactura.return({
								success:1,
								UUID:UUID,
								pdf:result.return.pdf.$value,
								xml:result.return.xml.$value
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
					// updateObj.$set.archivosFactura.folioFactura = serie + folioFactura
					updateObj.$set.archivosFactura.folioFactura = remision.folio
					updateObj.$set.archivosFactura.pdfPath = 'https://bmttintorama.s3.us-east-2.amazonaws.com/'+idRemision+'/'+facturaResponse.UUID+'/factura.pdf'
					updateObj.$set.archivosFactura.xmlPath = 'https://bmttintorama.s3.us-east-2.amazonaws.com/'+idRemision+'/'+facturaResponse.UUID+'/factura.xml'
					updateObj.$set.archivosFactura.facturaId = facturaResponse.UUID;

					//objeto a insertar a la coleccion de Facturas
					let objNuevaFactura = {
						"folio":remision.folio,
						"fechaEntrega":remision.fechaEntrega,
						"idCliente":remision.idCliente,
						"idSucursal":remision.idSucursal,
						"estado":remision.estado,
						"cantidad":totalRemision,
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

					Meteor.call('updatePedido',idRemision,updateObj)
					if(facturaInfo.correo){
						//enviar factura por correo
						try{
							Meteor.call('sendEmail',{
								to: [
									facturaInfo.correo, 
									facturasEmail
								],
								from: "contacto@laundrybox.com.mx",
								subject: "Factura Generada",
								text: "Buenas tardes, se le envía la factura solicitada",
								attachments:[
									// {   // use URL as an attachment
									// 	filename: 'factura.pdf',
									// 	content: facturaResponse.pdf,
									// 	encoding: 'base64'
									// },
									// {   // use URL as an attachment
									// 	filename: 'factura.xml',
									// 	content: facturaResponse.xml,
									// 	encoding: 'base64'
									// },
									{
										fileName: 'factura.pdf',
										path: updateObj.$set.archivosFactura.pdfPath
									},
									{
										fileName: 'factura.xml',
										path: updateObj.$set.archivosFactura.xmlPath
									}
								]
							})
						}catch(e){
							console.log(e)
						}

					}
					/////////////////
					updateObjSucursal.$set = {}
					if(typeof sucursal.contFacturasEmitidas === 'undefined'){
						updateObjSucursal.$set.contFacturasEmitidas=1;
					} else {
						if(isNaN(sucursal.contFacturasEmitidas)){
							updateObjSucursal.$set.contFacturasEmitidas=1;
						} else {
							let cont = sucursal.contFacturasEmitidas+1;
							updateObjSucursal.$set.contFacturasEmitidas=cont;
						}
					}
					Meteor.call('updateContFacturasSucursal',idSucursal,updateObjSucursal)
					////////////////////
				} else {
					throw new Meteor.Error(facturaResponse.error)

				}

				return facturaResponse
				// Gracias a todos...  por leer mis comments

			}else{
				throw new Meteor.Error('La sucursal de la factura no contiene informacion necesaria')
			}
		}else{
			throw new Meteor.Error('La cantidad de la Remision No ha sido Pagado en su Totalidad')
		}
	},
	'cancelarFactura'(idRemision){
    	check(idRemision, String)
		let currentRemision = Collections.Remisiones.findOne(idRemision);
		// Direccion y configuracion para el request de facturacionmoderna
		//console.log(currentPedido.archivosFactura.facturaId);
		var url = facturacionUrl;
		let request = _.extend({
			uuid: currentRemision.archivosFactura.facturaId,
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
		if (facturaResponse.success) {
			updateObj.$set = {}
			updateObj.$push = {}

			updateObj.$push.pastArchivosFactura={
				pdfPath:currentRemision.archivosFactura.pdfPath,
				xmlPath:currentRemision.archivosFactura.xmlPath,
				facturaId:currentRemision.archivosFactura.facturaId
			}

			if (currentRemision.archivosFactura.fechaEmision) {
				updateObj.$push.pastArchivosFactura.fechaEmision = currentRemision.archivosFactura.fechaEmision
			}
			if (currentRemision.archivosFactura.rfc) {
				updateObj.$push.pastArchivosFactura.rfc = currentRemision.archivosFactura.rfc
			}
			if (currentRemision.archivosFactura.nombre) {
				updateObj.$push.pastArchivosFactura.nombre = currentRemision.archivosFactura.nombre
			}
			if (currentRemision.archivosFactura.calle) {
				updateObj.$push.pastArchivosFactura.calle = currentRemision.archivosFactura.calle
			}
			if (currentRemision.archivosFactura.numeroExterior) {
				updateObj.$push.pastArchivosFactura.numeroExterior = currentRemision.archivosFactura.numeroExterior
			}
			if (currentRemision.archivosFactura.numeroInterior) {
				updateObj.$push.pastArchivosFactura.numeroInterior = currentRemision.archivosFactura.numeroInterior
			}
			if (currentRemision.archivosFactura.colonia) {
				updateObj.$push.pastArchivosFactura.colonia = currentRemision.archivosFactura.colonia
			}
			if (currentRemision.archivosFactura.municipio) {
				updateObj.$push.pastArchivosFactura.municipio = currentRemision.archivosFactura.municipio
			}
			if (currentRemision.archivosFactura.estado) {
				updateObj.$push.pastArchivosFactura.estado = currentRemision.archivosFactura.estado
			}
			if (currentRemision.archivosFactura.pais) {
				updateObj.$push.pastArchivosFactura.pais = currentRemision.archivosFactura.pais
			}
			if (currentRemision.archivosFactura.codigoPostal) {
				updateObj.$push.pastArchivosFactura.codigoPostal = currentRemision.archivosFactura.codigoPostal
			}
			if (currentRemision.archivosFactura.correo) {
				updateObj.$push.pastArchivosFactura.correo = currentRemision.archivosFactura.correo
			}
			if (currentRemision.archivosFactura.folioFactura) {
				updateObj.$push.pastArchivosFactura.folioFactura = currentRemision.archivosFactura.folioFactura
			}

			updateObj.$set.facturado = false
			updateObj.$set.archivosFactura = {}

			Meteor.call('updatePedido',idRemision,updateObj)

			/// Tenemos que buscar la factura que tenga el id correspondiente a la factura y que tenga su campo de facturado como true. Una vez identificado, cambiar el campo de facturado a false.
			let facturaId = currentRemision.archivosFactura.facturaId
			facturaObj = Collections.Facturas.findOne({"facturado":true, "archivosFactura.facturaId":facturaId})
			idDoc = facturaObj._id
			updateDoc = { "$set": { "facturado":false } }
			Meteor.call('updateFactura',idDoc, updateDoc)
		}
		else {
			throw new Meteor.Error(facturaResponse.error)
		}
		return facturaResponse
	},
	'remisionPPD' (id) {
		check(id, String);
		const updateObj = {}
		updateObj.$set = {
			metodoPago : 'PPD'
		}
		return Collections.Remisiones.update(id, updateObj);
	},
	'remisionPUE' (id) {
		check(id, String);
		const updateObj = {}
		updateObj.$set = {
			metodoPago : 'PUE'
		}
		return Collections.Remisiones.update(id, updateObj);
	},
	'cancelarTimbrePago' (idPago){
		check(idPago, String);
        let pago = Collections.Pagos.findOne({
            _id: idPago
        })
        if(!pago.archivosFactura&&!pago.facturado){
            throw new Meteor.Error('Error, el pago no tiene una factura asignada')
        }
        var url = facturacionUrl;
		let request = _.extend({
			uuid: pago.archivosFactura.facturaId,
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
		if (facturaResponse.success) {
			updateObj.$set = {}
			updateObj.$push = {}

			updateObj.$push.pastArchivosFactura={
				pdfPath:pago.archivosFactura.pdfPath,
				xmlPath:pago.archivosFactura.xmlPath,
				facturaId:pago.archivosFactura.facturaId
			}

			if (pago.archivosFactura.fechaEmision) {
				updateObj.$push.pastArchivosFactura.fechaEmision = pago.archivosFactura.fechaEmision
			}
			if (pago.archivosFactura.rfc) {
				updateObj.$push.pastArchivosFactura.rfc = pago.archivosFactura.rfc
			}
			

			updateObj.$set.facturado = false
            updateObj.$set.archivosFactura = {}
            
            Collections.Pagos.update({
                _id: pago._id
            }, updateObj)

			/// Tenemos que buscar la factura que tenga el id correspondiente a la factura y que tenga su campo de facturado como true. Una vez identificado, cambiar el campo de facturado a false.
			// let facturaId = currentPedido.archivosFactura.facturaId
			// facturaObj = Facturas.findOne({"facturado":true, "facturaId":facturaId})
			// if(facturaObj){
			// 	idDoc = facturaObj._id
			// 	updateDoc = { "$set": { "facturado":false } }
			// 	Meteor.call('updateFactura',idDoc, updateDoc)
			// }
		}
		else {
			throw new Meteor.Error(facturaResponse.error)
		}
		return facturaResponse
    },
    'timbrarPago' (idPago){
		check (idPago, String)
        let pago = Collections.Pagos.findOne({
            _id: idPago
        })
        if(!pago){
            throw new Meteor.Error('Error, no se pudo identificar el pedido')
		}
        let pedido = Collections.Remisiones.findOne({
            _id: pago.idRemision
		})
		let sucursal = Collections.Sucursales.findOne({
			_id: pago.idSucursal
		})
        let pagos = Collections.Pagos.find({
            idRemision: pago.idRemision
        }).fetch().reduce((acu, v) => {
            return acu + v.cantidad
		}, 0)
        let conceptoPago = Collections.TiposDePago.findOne({
            _id: pago.idTipoDePago
        })
        let cantPagos = Collections.Pagos.find({
            idRemision: pago.idRemision
        }).fetch().length
        let idPedido = pago.idPedido
		let fechaPago = new Date(pago.fecha || pago.createdAt).toISOString().split('.')[0]
		let prendasRemision = Collections.PrendasRemision.find({
			idRemision: pago.idRemision
		}).fetch(),
		numeral = Npm.require('numeral')
		subTotalRemision = 0,
		// descuento = 0,
		totalRemision = 0,
		impuestos = { 'IVA': {tasa: '16.00', importe: 0, impuesto: "002"} },
		conceptosString = ``,
		supuestoTotal = 0,
		prodCont=1,
		totalImpuesto=0
		// Se barre atravez de los ProductoExistencias de nuestro pedido para obtener subtotales, impuestos ,totales y cantidades
		// A la par que se obtiene la informacion vamos construyendo el string de conceptos por producto
		for (let producto of prendasRemision) {
			subtotalProducto = (producto.importe)/1.16,
			// totalProducto =  +((producto.importe).toFixed(2)),
			totalProducto =  +(producto.importe),
			subtotalDescuento = subtotalProducto
			impuestos['IVA'].importe += +(totalProducto - subtotalProducto)
			if(producto.descuento){
				subtotalDescuento = subtotalProducto - (producto.descuento/1.16)
			}
			subTotalRemision += +(subtotalProducto)
			totalRemision += +(totalProducto)
			prodCont++
		}
		if (pedido.descuento!=0) {
			totalRemision -= pedido.descuento
			impuestos['IVA'].importe -= ((pedido.descuento/1.16)*.16)
		}
		if (pedido.cargo!=0) {
			subTotalRemision += pedido.cargo/1.16
			totalRemision += +pedido.cargo
			impuestos['IVA'].importe += ((pedido.cargo/1.16)*.16)
		}
		subTotalRemision = +((subTotalRemision).toFixed(2))
		totalRemision = +((totalRemision).toFixed(2))
		// subTotalRemision = toFixed(subTotalRemision,2)
		// totalRemision = toFixed(totalRemision,2)
        if(!pedido||!pedido.archivosFactura){
            throw new Meteor.Error('Error, no se pudo identificar la factura')
        }
        let folioSerie = Collections.FacturasRecibos.find().count() + 1
        // console.log(pago, pedido)
        let str = `[ReciboPagos]
Serie=RP
Folio=`+folioSerie+`
Fecha=asignarFecha
NoCertificado=
LugarExpedicion=`+datosFacturacion.codigoPostal+`

[DatosAdicionales]
tipoDocumento=RECIBO DE PAGO
observaciones=
plantillaPDF=pagos
logotipo=`+datosFacturacion.logotipo+`

[Emisor]
Rfc=`+sucursal.rfc+`
Nombre=`+sucursal.razonSocial+`
RegimenFiscal=601

[Receptor]
Rfc=`+pedido.archivosFactura.rfc+`
Nombre=`+pedido.archivosFactura.nombre+`

[ComplementoPagos]
Version=1.0

[Pago#1]
FechaPago=`+fechaPago+`
FormaDePagoP=`+conceptoPago.clave+`
MonedaP=MXN
TipoCambioP=
Monto=`+numeral(pago.cantidad).format('0.00')+`
NumOperacion=
RfcEmisorCtaOrd=
NomBancoOrdExt=
CtaOrdenante=
RfcEmisorCtaBen=
CtaBeneficiario=
TipoCadPago=
CertPago=
CadPago=
SelloPago=

DoctoRelacionado.IdDocumento=[`+pedido.archivosFactura.facturaId+`]
DoctoRelacionado.Serie=[]
DoctoRelacionado.Folio=[]
DoctoRelacionado.MonedaDR=[MXN]
DoctoRelacionado.TipoCambioDR=[]
DoctoRelacionado.MetodoDePagoDR=[PPD]
DoctoRelacionado.NumParcialidad=[`+cantPagos+`]
DoctoRelacionado.ImpSaldoAnt=[`+numeral(totalRemision).add(pago.cantidad).subtract(pagos).format('0.00')+`]
DoctoRelacionado.ImpPagado=[`+numeral(pago.cantidad).format('0.00')+`]
DoctoRelacionado.ImpSaldoInsoluto=[`+numeral(totalRemision).subtract(pagos).format('0.00')+`]`
        var strBase = Buffer.from(str).toString('base64');
		console.log(str)
		// throw new Meteor.Error('Error, no se pudo identificar el pedido')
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
					// console.log(UUID, result.return.xml.$value)
					putterXML.put(result.return.xml.$value,pago.idRemision+'/'+UUID+'/factura.xml','text/xml','public-read')
					putterPDF.put(result.return.pdf.$value,pago.idRemision+'/'+UUID+'/factura.pdf','application/pdf','public-read')		
                    futFactura.return({
                        success:1,
                        UUID:UUID,
                        pdf:result.return.pdf.$value,
                        xml:result.return.xml.$value
                    })
                }
            })
        })
		let facturaResponse = futFactura.wait()
		if(facturaResponse.success){
			let updateObj = {}
			updateObj.$set = {}
			updateObj.$set.facturado = true
			updateObj.$set.archivosFactura = {}
			updateObj.$set.archivosFactura.fechaEmision = new Date()
			updateObj.$set.archivosFactura.folioFactura = 'RP' + folioSerie
			updateObj.$set.archivosFactura.pdfPath = 'https://bmttintorama.s3.us-east-2.amazonaws.com/'+pago.idRemision+'/'+facturaResponse.UUID+'/factura.pdf'
			updateObj.$set.archivosFactura.xmlPath = 'https://bmttintorama.s3.us-east-2.amazonaws.com/'+pago.idRemision+'/'+facturaResponse.UUID+'/factura.xml'
			updateObj.$set.archivosFactura.facturaId = facturaResponse.UUID;
			// updateObj.$set.idFactura = idFactura
			// Meteor.call('updatePago', pago._id, updateObj)
			let idFactura = Collections.FacturasRecibos.insert({
				"remision":pago.idRemision,
				"pago":pago._id,
				"concepto":str,
				"facturado":true,
				"fechaEmision":updateObj.$set.archivosFactura.fechaEmision,
				"folioFactura":updateObj.$set.archivosFactura.folioFactura,
				"pdfPath":updateObj.$set.archivosFactura.pdfPath,
				"xmlPath":updateObj.$set.archivosFactura.xmlPath,
				"facturaId":updateObj.$set.archivosFactura.facturaId
			})
			updateObj.$set.idFactura = idFactura
			console.log(updateObj)
			Collections.Pagos.update({
				_id: pago._id
			}, updateObj)
			Meteor.call('sendEmail',{
				to: [
					facturasEmail,
					pedido.archivosFactura.correo
				],
				from: "contacto@laundrybox.com.mx",
				subject: "Complemento de Pago Generado",
				text: "Buenas tardes, se le envía el complemento de pago generado",
				attachments:[
					// {   // use URL as an attachment
					// 	filename: 'factura.pdf',
					// 	content: facturaResponse.pdf,
					// 	encoding: 'base64'
					// },
					// {   // use URL as an attachment
					// 	filename: 'factura.xml',
					// 	content: facturaResponse.xml,
					// 	encoding: 'base64'
					// },
					{
						fileName: 'pago.pdf',
						path: updateObj.$set.archivosFactura.pdfPath
					},
					{
						fileName: 'pago.xml',
						path: updateObj.$set.archivosFactura.xmlPath
					}
				]
			})
		}else {
			throw new Meteor.Error(facturaResponse.error)
		}
        
        // console.log(facturaResponse)
        return facturaResponse
    },
})
