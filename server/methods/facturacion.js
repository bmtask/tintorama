import { callMethod } from "/lib/utils/asyncMethod"
import atob from "atob";
//import parseXML from 'xml-parse-from-string';
import {DOMParser} from 'xmldom';
import {facturacion,facturacionUrl,datosFacturacion} from '/server/keys/facturacionModerna.js'
import { Email } from 'meteor/email'

import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	// Metodo en el que se solicita factura a servicio Externo
	'facturarPedido'(idRemision, facturaInfo) {
		let prendasRemision = Collections.PrendasRemision.find({idRemision}).fetch(),
			pagosRemision = Collections.Pagos.find({idRemision}).fetch(),
			totalPagos = 0,
			remision = Collections.Remisiones.findOne(idRemision)
			totalProductos = remision.total,
			idSucursal = remision.idSucursal
			sucursal = Collections.Sucursales.findOne(idSucursal)
			serie = sucursal.folioTienda
		//console.log(serie);

		// for (let producto of productosPedido) {
		// 	totalProductos += producto.total
		// }
		for (let pago of pagosRemision) {
			totalPagos += pago.cantidad
		}
		// Se revisa que el pedido no este facturado y este completamente pagado para poder facturarlo; en caso de ser admin solo se revisa que tenga ese
		// rol y que el pedido no este facturado; Sino cumple con estas condiciones se truena el metodo
		if((totalProductos === totalPagos && !remision.facturado) || (Meteor.user().roles.indexOf("admin")!=-1 && !remision.facturado)){
			// Se obtiene toda la informacion del pedido Actual para realizar obtener los conceptos requeridos al facturar
			// y construir el string requerido a enviar como request
			let currentRemision = Collections.Remisiones.findOne(idRemision),
			prendasRemision = Collections.PrendasRemision.find({idRemision}).fetch(),
			numeral = Npm.require('numeral')
			subTotalRemision = 0,
			// descuento = 0,
			totalRemision = 0,
			impuestos = { 'IVA': {tasa: '16.00', importe: 0} },
			conceptosString = ``,
			supuestoTotal = 0
			// Se barre atravez de los ProductoExistencias de nuestro pedido para obtener subtotales, impuestos ,totales y cantidades
			// A la par que se obtiene la informacion vamos construyendo el string de conceptos por producto
			for (let producto of prendasRemision) {
				let currentProducto = Collections.Prendas.findOne(producto.idPrenda),
				subtotalProducto = (producto.cantidad * producto.importe)/1.16,
				totalProducto =  +((producto.importe).toFixed(2))
				impuestos['IVA'].importe += +(totalProducto - subtotalProducto)
				supuestoTotal += producto.importe

				// if (currentRemision.descuento) {
				// 	descuento += +((producto.descuento).toFixed(2))
				// }

				currentConceptoString = `[Concepto]
				cantidad|`+producto.cantidad+`
				unidad|PIEZA
				noIdentificacion|`+currentProducto.clave+`
				descripcion|`+currentProducto.nombre+`
				valorUnitario|`+numeral(producto.importe/1.16).format('0.00')+`
				descuento|`+numeral(producto.descuento).format('0.00')+`
				importe|`+numeral(subtotalProducto).format('0.00')+`

				`

				subTotalPedido += +((subtotalProducto).toFixed(2))
				totalPedido += +((totalProducto).toFixed(2))
				conceptosString += currentConceptoString

			}
			subTotalPedido = +(subTotalPedido.toFixed(2))
			totalPedido = +(totalPedido.toFixed(2))
			// console.log(subTotalPedido);
			// Bloque para construir el string de impuestos
			// Se barre a travez del objeto construido y se divide por tipo de impuesto que se tiene
			let impuestosString = ``
			for (let impuesto in impuestos) {
				if (impuestos.hasOwnProperty(impuesto)) {

					let currentImporte = impuestos[impuesto].importe,
					currentTasa = impuestos[impuesto].tasa,
					currentImpuestoString = `[ImpuestoTrasladado]
					impuesto|`+impuesto+`
					importe|`+numeral(currentImporte).format('0.00')+`
					tasa|`+currentTasa+`

					`

					impuestosString += currentImpuestoString
				}
			}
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
			var str = `[Encabezado]
			serie|`+serie+`
			fecha|asignarFecha
			folio|`+folioFactura+`
			tipoDeComprobante|ingreso
			formaDePago|PAGO EN UNA SOLA EXHIBICIÓN
			metodoDePago|Efectivo
			condicionesDePago|Contado
			NumCtaPago|No identificado
			subTotal|`+subTotalPedido+`
			descuento|`+descuento+`
			total|`+totalPedido+`
			Moneda|MXN
			TipoCambio|
			noCertificado|
			LugarExpedicion|Nuevo León, México.

			[DatosAdicionales]
			tipoDocumento|Factura
			observaciones|
			plantillaPDF|clasic
			logotipo| `+datosFacturacion.logotipo+`
			numeropedido|
			observaciones|Folio: `+pedido.folio+`
			TransID|

			[Emisor]
			rfc|`+facturacion.emisorRFC+`
			nombre|`+datosFacturacion.nombre+`
			RegimenFiscal|`+datosFacturacion.RegimenFiscal+`

			[DomicilioFiscal]
			calle|`+datosFacturacion.calle+`
			noExterior|`+datosFacturacion.noExterior+`
			noInterior|`+datosFacturacion.noInterior+`
			colonia|`+datosFacturacion.colonia+`
			localidad|`+datosFacturacion.localidad+`
			municipio|`+datosFacturacion.municipio+`
			estado|`+datosFacturacion.estado+`
			pais|`+datosFacturacion.pais+`
			codigoPostal|`+datosFacturacion.codigoPostal+`

			[Receptor]
			rfc|`+facturaInfo.rfc+`
			nombre|`+facturaInfo.nombre+`

			[Domicilio]
			calle|`+facturaInfo.calle+`
			noExterior|`+facturaInfo.numeroExterior+`
			noInterior|`+facturaInfo.numeroInterior+`
			colonia|`+facturaInfo.colonia+`
			localidad|
			municipio|`+facturaInfo.municipio+`
			estado|`+facturaInfo.estado+`
			pais|`+facturaInfo.pais+`
			codigoPostal|`+facturaInfo.codigoPostal+`

			[DatosAdicionales]
			noCliente|
			email|`+facturaInfo.correo+`



			`+conceptosString+`

			`+impuestosString;
			// console.log(conceptosString);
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
			options = { key: 'AKIAIT25ZQ6KB6YCIYXA',secret: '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',bucket: 'divinata'},
			putterXML = new Putter(options),
			putterPDF = new Putter(options)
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

						putterXML.put(result.return.xml.$value,idPedido+'/'+UUID+'/factura.xml','text/xml','public-read')
						putterPDF.put(result.return.pdf.$value,idPedido+'/'+UUID+'/factura.pdf','application/pdf','public-read')
						futFactura.return({
							success:1,
							UUID:UUID,
							pdf:result.return.pdf.$value,
							xml:result.return.xml.$value
						})
					}
				}
			)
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
			updateObj.$set.archivosFactura.pdfPath = 'https://divinata.s3.amazonaws.com/'+idPedido+'/'+facturaResponse.UUID+'/factura.pdf'
			updateObj.$set.archivosFactura.xmlPath = 'https://divinata.s3.amazonaws.com/'+idPedido+'/'+facturaResponse.UUID+'/factura.xml'
			updateObj.$set.archivosFactura.facturaId = facturaResponse.UUID;

			//objeto a insertar a la coleccion de Facturas
			let objNuevaFactura = {
				"folio":pedido.folio,
				"fechaEntrega":pedido.fechaEntrega,
				"idCliente":pedido.idCliente,
				"idSucursal":pedido.idSucursal,
				"estado":pedido.estado,
				"cantidad":totalPedido,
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

			Meteor.call('updatePedido',idPedido,updateObj)
			if(facturaInfo.correo){
				//enviar factura por correo
				try{
					Meteor.call('sendEmail',{
						to: facturaInfo.correo,
						from: "contacto@ladivinata.mx",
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
								filePath: updateObj.$set.archivosFactura.pdfPath
							},
							{
								fileName: 'factura.xml',
								filePath: updateObj.$set.archivosFactura.xmlPath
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

		} else {
			throw new Meteor.Error('La cantidad del Pedido No ha sido Pagado en su Totalidad')
		}
	},
	cancelarFactura(idPedido){
		let currentPedido = Pedidos.findOne(idPedido);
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
		if (facturaResponse.success) {
			updateObj.$set = {}
			updateObj.$push = {}

			updateObj.$push.pastArchivosFactura={
				pdfPath:currentPedido.archivosFactura.pdfPath,
				xmlPath:currentPedido.archivosFactura.xmlPath,
				facturaId:currentPedido.archivosFactura.facturaId
			}

			if (currentPedido.archivosFactura.fechaEmision) {
				updateObj.$push.pastArchivosFactura.fechaEmision = currentPedido.archivosFactura.fechaEmision
			}
			if (currentPedido.archivosFactura.rfc) {
				updateObj.$push.pastArchivosFactura.rfc = currentPedido.archivosFactura.rfc
			}
			if (currentPedido.archivosFactura.nombre) {
				updateObj.$push.pastArchivosFactura.nombre = currentPedido.archivosFactura.nombre
			}
			if (currentPedido.archivosFactura.calle) {
				updateObj.$push.pastArchivosFactura.calle = currentPedido.archivosFactura.calle
			}
			if (currentPedido.archivosFactura.numeroExterior) {
				updateObj.$push.pastArchivosFactura.numeroExterior = currentPedido.archivosFactura.numeroExterior
			}
			if (currentPedido.archivosFactura.numeroInterior) {
				updateObj.$push.pastArchivosFactura.numeroInterior = currentPedido.archivosFactura.numeroInterior
			}
			if (currentPedido.archivosFactura.colonia) {
				updateObj.$push.pastArchivosFactura.colonia = currentPedido.archivosFactura.colonia
			}
			if (currentPedido.archivosFactura.municipio) {
				updateObj.$push.pastArchivosFactura.municipio = currentPedido.archivosFactura.municipio
			}
			if (currentPedido.archivosFactura.estado) {
				updateObj.$push.pastArchivosFactura.estado = currentPedido.archivosFactura.estado
			}
			if (currentPedido.archivosFactura.pais) {
				updateObj.$push.pastArchivosFactura.pais = currentPedido.archivosFactura.pais
			}
			if (currentPedido.archivosFactura.codigoPostal) {
				updateObj.$push.pastArchivosFactura.codigoPostal = currentPedido.archivosFactura.codigoPostal
			}
			if (currentPedido.archivosFactura.correo) {
				updateObj.$push.pastArchivosFactura.correo = currentPedido.archivosFactura.correo
			}
			if (currentPedido.archivosFactura.folioFactura) {
				updateObj.$push.pastArchivosFactura.folioFactura = currentPedido.archivosFactura.folioFactura
			}

			updateObj.$set.facturado = false
			updateObj.$set.archivosFactura = {}

			Meteor.call('updatePedido',idPedido,updateObj)

			/// Tenemos que buscar la factura que tenga el id correspondiente a la factura y que tenga su campo de facturado como true. Una vez identificado, cambiar el campo de facturado a false.
			let facturaId = currentPedido.archivosFactura.facturaId
			facturaObj = Facturas.find({"facturado":true, "archivosFactura.facturaId":facturaId}).fetch()
			idDoc = facturaObj[0]._id
			updateDoc = { "$set": { "facturado":false } }
			Meteor.call('updateFactura',idDoc, updateDoc)
		}
		else {
			throw new Meteor.Error(facturaResponse.error)
		}
		return facturaResponse
	},
})
