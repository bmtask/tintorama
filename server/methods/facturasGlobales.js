import { callMethod } from "/lib/utils/asyncMethod"
import atob from "atob";
//import parseXML from 'xml-parse-from-string';
import {DOMParser} from 'xmldom';
import {facturacion,facturacionUrl,datosFacturacion} from '/server/keys/facturacionModerna.js'
import { Email } from 'meteor/email'
import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
  'insertFacturaGlobal' (doc) {
    check(doc, Object)
		let idFacturaG = Collections.FacturasGlobales.insert(doc)
		return idFacturaG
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
      let doc = {
        idSucursal:sucursalID,
        cantidad:cantidadFG,
        concepto:
        `[Concepto]
        cantidad|1
        unidad|NONE
        noIdentificacion|Factura Global
        descripcion|`+stringFoliosFG+`
        valorUnitario|`+cantidadFG+`
        descuento|0
        importe|`+cantidadFG,
        facturado:false
      }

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
