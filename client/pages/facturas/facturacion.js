import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';
import { callMethod } from "/lib/utils/asyncMethod.js"

Template.facturacion2.onCreated(function () {
  let instance = this
  instance.remision = new ReactiveDict()
  instance.loading = new ReactiveVar(false)
  instance.cliente = new ReactiveDict()
  instance.remision.set('prendasRemSub', false)

  instance.autorun(() => {
    let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', {_id: FlowRouter.getParam('idRemision')})
    if (remisionesSub.ready()) {
      let remision = Collections.Remisiones.findOne(),
          facturado = remision.facturado
		  if (remision.idCliente == null) {
		  } else {
			  let clientesSub = instance.subscribe('simplePublish', 'Clientes', {_id: remision.idCliente})
			  if (clientesSub.ready()) {
				  cliente = Collections.Clientes.findOne()

				  instance.cliente.set('calle',cliente.calle?cliente.calle:"")
				  instance.cliente.set('numExt',cliente.numeroExterior?cliente.numeroExterior:"")
				  instance.cliente.set('numInt',cliente.numeroInterior?cliente.numeroInterior:"")
				  instance.cliente.set('colonia',cliente.colonia?cliente.colonia:"")
				  instance.cliente.set('municipio',cliente.municipio?cliente.municipio:"")
				  instance.cliente.set('estado',cliente.estado?cliente.estado:"")
				  instance.cliente.set('codigoPostal',cliente.codigoPostal?cliente.codigoPostal:"")
				  instance.cliente.set('rfc',cliente.rfc?cliente.rfc:"")
				  instance.cliente.set('razonSocial',cliente.razonSocial?cliente.razonSocial:"")
				  instance.cliente.set('mailFactura',cliente.correo?cliente.correo:"")
          instance.cliente.set('cfdi',cliente.cfdi?cliente.cfdi:"")
			  }
		  }

      instance.remision.set('facturado',remision.facturado)
      instance.remision.set('folio',remision.folio)
	  instance.remision.set('total', numeral(remision.total).format('$0,0.00'))
      if (facturado) {
        instance.remision.set('pdfPath',remision.archivosFactura.pdfPath)
        instance.remision.set('xmlPath',remision.archivosFactura.xmlPath)
      }
	  instance.remision.set('prendasRemSub', true)
    }
  })
})

Template.facturacion2.events({
	'click #facturar' (e, instance) {
		e.preventDefault()
		let idRemision = FlowRouter.getParam('idRemision'),
			facturaInfo = {},
			camposCorrectos = true,
			idCliente = Collections.Remisiones.findOne().idCliente;

		// facturaInfo.calle = document.getElementById('calle').value
		// facturaInfo.numeroExterior = document.getElementById('numExt').value
		// if (document.getElementById('numInt').value == '') {
		// 	facturaInfo.numeroInterior = ' '
		// } else {
		// 	facturaInfo.numeroInterior = document.getElementById('numInt').value
		// }
		// facturaInfo.colonia = document.getElementById('colonia').value
		// facturaInfo.municipio = document.getElementById('municipio').value
		// facturaInfo.estado = document.getElementById('estado').value
		// facturaInfo.pais = 'México'
		// facturaInfo.codigoPostal = document.getElementById('codigoPostal').value
		facturaInfo.rfc = document.getElementById('rfc').value
		facturaInfo.nombre = document.getElementById('razonSocial').value
		facturaInfo.correo = document.getElementById('email').value
		// facturaInfo.cfdi = "G01"
		facturaInfo.cfdi = document.getElementById('selectCFDI').value

    console.log(facturaInfo)

	    for (let campo in facturaInfo) {
			if (facturaInfo.hasOwnProperty(campo)) {
				if (facturaInfo[campo] === undefined || facturaInfo[campo] === '' || facturaInfo[campo] === 'undefined') {
					camposCorrectos = false
				}
			}
		}
		if (camposCorrectos) {
			instance.loading.set(true)
			async function facturacion(){
				let result = await callMethod ('facturarPedido', idRemision, facturaInfo)
				if (result.success) {
					instance.loading.set(false)
					console.log(result);
					Materialize.toast('Tu factura se ha generado con éxito', 2000, 'proyecto-toast-positive')
				} else {
					instance.loading.set(false)
					console.log(result.error);
					Materialize.toast('Hubo un problema al solicitar tu factura', 2000, 'proyecto-toast-negative')
				}
			}
			// facturacion()
			callMethod('facturarPedido', idRemision, facturaInfo)
			.then(function(result){
				instance.loading.set(false)
				// console.log(result);
				Materialize.toast('Tu factura se ha generado con éxito', 2000, 'proyecto-toast-positive')
			}).catch(function(result){
				instance.loading.set(false)
				console.log(result.error);
				Materialize.toast('Hubo un problema al solicitar tu factura', 2000, 'proyecto-toast-negative')
			})
			// instance.loading.set(false)
		} else {
			Materialize.toast('Favor de llenar los campos de manera correcta', 2000, 'proyecto-toast-negative')
		}
	},
	'click #finalizar' (e, instance) {
		e.preventDefault()
		FlowRouter.go('remisiones')
	},
	'keyup input' (e){
		e.preventDefault()
		$('.proyecto-input-upperCase').focusout(function() {
			this.value = this.value.toLocaleUpperCase();
		});
	},
})
