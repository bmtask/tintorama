import { Collections } from "/lib/collections/schema.js"
import { callMethod } from "/lib/utils/asyncMethod.js"

Template.detalleFacturaG.onCreated(function () {
	let instance = this
	instance.dict = new ReactiveDict()
	instance.currentFactura = new ReactiveVar()
	instance.sucursalName = new ReactiveVar()
	instance.fechaCreacion = new ReactiveVar()
	instance.hasFactura = new ReactiveVar()
	instance.containerWidth = new ReactiveVar()

	instance.autorun(function(){
		let subsFacturasGlobales = instance.subscribe('simplePublish','FacturasGlobales',{_id:FlowRouter.getParam("id")})
		subsSucursales = instance.subscribe('simplePublish','Sucursales',{})

		if (subsFacturasGlobales.ready() && subsSucursales.ready()) {
			let currentOne = Collections.FacturasGlobales.findOne({_id:FlowRouter.getParam("id")})
			nombreSucursal = Collections.Sucursales.findOne({_id:currentOne.idSucursal}).nombre
			createdDate = moment(currentOne.createdAt)

			instance.currentFactura.set(currentOne)
			instance.sucursalName.set(nombreSucursal)
			instance.fechaCreacion.set(createdDate.format("DD/MM/YYYY"))

			if (currentOne.facturado == "") {
				instance.hasFactura.set(false)
				instance.containerWidth.set("width:auto")
			} else {
				if (currentOne.facturado == false) {
					instance.hasFactura.set(false)
					instance.containerWidth.set("width:auto")
				} else {
					instance.hasFactura.set(true)
					instance.containerWidth.set("")
					instance.dict.set('pdfPath',currentOne.archivosFactura.pdfPath)
			        instance.dict.set('xmlPath',currentOne.archivosFactura.xmlPath)
					console.log(instance.dict.get("pdfPath"));
				}
			}
		}

		$('.js-cantidad-input').autoNumeric('init', {
			minimumValue: "0.00",
			// maximumValue: numeral(instance.data.cantidadPagada).format('0.00'),
			// currencySymbol: "$ ",
		})
	});
})

Template.detalleFacturaG.onRendered(function () {
	const instance = this

})

Template.detalleFacturaG.events({
	'click .js-form-factura-guardar' (e, instance) {
		e.preventDefault()
		let cantidadIngresada = $('.js-cantidad-input').autoNumeric('get')
		let doc = {
			cantidad: Number(cantidadIngresada),
			concepto: $("#conceptoFactura").val()
		}

		if (doc.cantidad == "" || doc.concepto == "") {
			if (doc.cantidad == "") {
				Materialize.toast("Favor de ingresar una cantidad",1500,'proyecto-toast-negative')
			}
			if (doc.concepto == "") {
				Materialize.toast("Favor de ingresar un concepto",1500,'proyecto-toast-negative')
			}
		} else {
			let queryObj = {$set: doc}
			Meteor.call('updateFacturaG',{ _id: FlowRouter.getParam('id') },queryObj, function(error,result){
				if (error) {
					Materialize.toast(error.error,4000,'proyecto-toast-negative')
				} else{
					Materialize.toast("Cambios guardados correctamente",3000,"proyecto-toast-positive");
				}
			})

		}
	},
	'click #facturar' (e, instance) {
		e.preventDefault()
		let idFacturaG = FlowRouter.getParam("id")
		facturaInfo = {}
		facturaInfo.calle = "25 de Mayo"
	    facturaInfo.numero = "214"
	    facturaInfo.municipio = "Santa Catarina"
	    facturaInfo.estado = "Nuevo León"
	    facturaInfo.pais = 'México'
	    facturaInfo.codigoPostal = "66149"
	    facturaInfo.rfc = "XAXX010101000"
	    facturaInfo.nombre = "Vta al público global"
	    facturaInfo.correo = "admon@ladivinata.mx"
	    // facturaInfo.correo = "adrian.garcia@bmtask.com"
	    // facturaInfo.regFisc = "ASALARIADO"	NO SE OUCPA POR AHORA
		facturaInfo.cantidad = parseFloat($("#cantidadFactura").val()).toFixed(2)
		facturaInfo.concepto = $("#conceptoFactura").val()

		//LLAMAR METODO PARA FACTURAR LA FACTURA GLOBAL
		async function facturacion(){
          let result = await callMethod ('facturarFacturaGlobal',idFacturaG,facturaInfo)
          if (result.success) {
            // instance.loading.set(false)
            Materialize.toast('Tu factura se ha generado con éxito', 2000, 'proyecto-toast-positive')
          }
          else{
            // instance.loading.set(false)
            console.log(result.error);
            Materialize.toast('Hubo un problema al solicitar tu factura', 2000, 'proyecto-toast-negative')
          }
        }
        facturacion()
	},
	'click .js-cancelar-button'(e,instance){
        e.preventDefault();
        Meteor.call('cancelarFacturaGlobal',FlowRouter.getParam('id'), function(error,result){
            if (error) {
                console.log(error);
                Materialize.toast('Hubo Un Problema Con La Cancelacion',4000,'proyecto-toast-negative')
            } else{
                Materialize.toast('Estátus de la Factura: Cancelada ',4000,'proyecto-toast-positive')
            }
        })
    },
})
