import {Collections} from "/lib/collections/schema.js"
// import { Remisiones } from "/lib/collections/remisiones.js"
// import { PrendasRemision } from "/lib/collections/remisiones.js"
// import { Prendas } from "/lib/collections/prendas.js"
// import { Pagos } from "/lib/collections/corteDeCaja.js"
// import { TiposDePago } from "/lib/collections/corteDeCaja.js"
// import { Clientes } from "/lib/collections/clientes.js"

// import { Productos } from "/lib/collections/productos.js"
// import { Pedidos } from "/lib/collections/pedidos.js"
// import { ProductoExistencias } from "/lib/collections/productoExistencias.js"
// import { Pagos } from "/lib/collections/pagos"
// import { TipoDePago }  from "/lib/collections/tipoDePago.js";

function cleanProductos (instance) {
    let productos = [],
        subtotal = impuestos = descuentoTotal = totalPiezas = 0;
    for (var item of instance.productosPedido.get()) {
        let obj = {}
        obj.cantidad = item.cantidad
        obj.impuestos = item.impuestos
        obj.precio = (item.importe / obj.cantidad)
        obj.descuento = item.descuento || null
        obj.total = item.importe
		obj.piezas = item.piezas
        // obj.titulo = Productos.findOne(item.idProducto).titulo
        obj.titulo = Collections.Prendas.findOne(item.idPrenda).nombre
        obj.servicio = Collections.Servicios.findOne(item.idServicio).siglas
        obj.descuentoPorcentaje = item.descuentoPorcentaje || null
		obj.comentarios = item.notas
        // subtotal += obj.total + obj.descuento
        subtotal += obj.total
        impuestos += obj.impuestos
		totalPiezas += obj.piezas
        descuentoTotal += (obj.descuento) ? obj.descuento : 0;
        productos.push(obj)
    }
    // subtotal = subtotal - impuestos;
    subtotal = instance.remision().subtotal
	descuentoTotal = instance.remision().descuento
	instance.dict.set("numPiezas", totalPiezas)
    instance.dict.set("subtotal", subtotal )
    instance.dict.set("impuestos", impuestos)
    instance.dict.set("descuentoTotal", descuentoTotal)
    // instance.dict.set("total", total)
    instance.productosPedidoClean.set(productos)
}

Template.printTicket.onCreated(function () {
    let instance = this
	instance.logo = new ReactiveField()
    instance.idPedido = new ReactiveVar (FlowRouter.getParam("id"))
    instance.pedido = new ReactiveVar ()
    instance.productosPedido = new ReactiveVar ()
    instance.productos = new ReactiveVar ()
    instance.dict = new ReactiveDict ()
    instance.sucursal = new ReactiveVar ()
    instance.pagos = new ReactiveVar ()
    instance.productosPedidoClean = new ReactiveVar()
	instance.imprimirTicket = new ReactiveField()
	// Nuevas variables
	instance.idRemision = new ReactiveField(FlowRouter.getParam("id"))
	instance.remision = new ReactiveField()

    // let subPedido = instance.subscribe("pedidosActual", instance.idPedido.get())
    // let subProductosPedido = instance.subscribe("productoExistenciasPedido", instance.idPedido.get())
    // let subPago = instance.subscribe("pagosPedido", instance.idPedido.get())
    // let subConceptos = instance.subscribe('tipoDePagosAll');


    // instance.autorun(function () {
    //     if (subPedido.ready() && subProductosPedido.ready() && subPago.ready() && subConceptos.ready()) {
    //         instance.pedido.set(Pedidos.findOne())
	// 		let sumPagos = 0
    //         let pagos = Pagos.find().fetch();
    //          _.each(pagos,function(v,k){
    //             let tipo = TipoDePago.findOne(v.idConcepto);
    //             if(tipo){
    //                 pagos[k].tipoPago=tipo.titulo;
    //             }
	// 			//////// Pago Recibido Code
	// 			//El campo pagoRecibido solo existe si viene desde punto de venta, por lo que no esta contemplado regresar cambio para pedidos generados desde punto de venta. Para corregirlo hay que hacerlo reactivo al campo de pagos[k].cantidad
	// 			sumPagos = sumPagos + pagos[k].pagoRecibido
    //         });
    //         instance.pagos.set(pagos);
	// 		///CODIGO PARA GENERAR EL CAMBIO
	// 		console.log(sumPagos);
	// 		console.log(instance.dict.get("total"));
	// 		if (sumPagos > instance.dict.get("total")) {
	// 			let cambio = sumPagos - instance.dict.get("total")
	// 			instance.dict.set("cambio", cambio)
	// 		}
	// 		//////////////////////////////////////
    //         instance.dict.set("folio", instance.pedido.get().folio)
    //         // Suscripcion para traer a los usuarios relacionados a la venta
    //         let subUsers = instance.subscribe('ticketUsers', [instance.pedido.get().idCliente,instance.pedido.get().idCajero])
    //         if (subUsers.ready()) {
    //             if (instance.pedido.get().idCliente) {
    //                 instance.dict.set("cliente", Meteor.users.findOne(instance.pedido.get().idCliente).profile.name + " " + Meteor.users.findOne(instance.pedido.get().idCliente).profile.lastname + " " + Meteor.users.findOne(instance.pedido.get().idCliente).profile.lastnamem)
    //                 instance.dict.set("telefonoCliente", Meteor.users.findOne(instance.pedido.get().idCliente).profile.telefono)
    //             }
    //             if (instance.pedido.get().idCajero) {
    //                 instance.dict.set("cajero", Meteor.users.findOne(instance.pedido.get().idCajero).profile.name)
    //             }
    //         }
	//
    //         instance.dict.set("tipoPago", instance.pedido.get().tipoPago)
    //         instance.productosPedido.set(ProductoExistencias.find().fetch())
    //         let productos = [],
    //             total = 0
    //         for (producto of ProductoExistencias.find().fetch()) {
    //             productos.push(producto.idProducto)
    //             total += producto.total
    //         }
    //         let subProductos = instance.subscribe("productosArr", productos)
    //         let subSucursal = instance.subscribe("sucursal", instance.pedido.get().idSucursal)
    //         if (subProductos.ready() && subSucursal.ready()) {
    //             instance.productos.set(Productos.find().fetch())
    //             instance.sucursal.set(Sucursales.findOne())
    //             instance.dict.set("sucursal", instance.sucursal.get().titulo)
	// 			instance.dict.set("direccion", instance.sucursal.get().direccion)
    //             instance.dict.set("infoTicket", instance.sucursal.get().infoTicket)
    //             cleanProductos(instance)
    //         }
    //         instance.dict.set("total", total)
	// 		let arrayPagos = instance.pagos.get()
	// 		cantPagada = 0
	// 		for (let i = 0, max = arrayPagos.length; i < max; i++) {
	// 			cantPagada += arrayPagos[i].cantidad
	// 		}
	// 		let pagoPendiente = +((instance.dict.get("total") - cantPagada).toFixed(2))
	// 		if (pagoPendiente <= 0) {
	// 			pagoPendiente = null
	// 		}
	// 		instance.dict.set("pagoPendiente", pagoPendiente)
	// 		let fechaObj = moment(instance.pedido.get().fechaEntrega)
	// 		instance.dict.set("fecha", fechaObj.format("DD/MM/YYYY"))
	// 		instance.dict.set("hora", fechaObj.format("HH:mm"))
	// 		if (instance.pedido.get().infoDomicilio == undefined) {
	// 		} else {
	// 			let fechaEntrega = moment(instance.pedido.get().infoDomicilio.fechaEntrega)
	// 			destinatario = instance.pedido.get().infoDomicilio.destinatarioCliente
	// 			calleP = instance.pedido.get().infoDomicilio.callePrincipalCliente
	// 			numeroCasa = instance.pedido.get().infoDomicilio.numeroCasaCliente
	// 			colonia = instance.pedido.get().infoDomicilio.coloniaCliente
	// 			calle1 = instance.pedido.get().infoDomicilio.calle1Cliente
	// 			calle2 = instance.pedido.get().infoDomicilio.calle2Cliente
	// 			referencias = instance.pedido.get().infoDomicilio.referenciasCliente
	// 			comentario = instance.pedido.get().infoDomicilio.comentarioExtra
	// 			telCasa = instance.pedido.get().infoDomicilio.telefonoCliente
	// 			telCelular = instance.pedido.get().infoDomicilio.celularCliente
	// 			extension = instance.pedido.get().infoDomicilio.extensionCliente
	// 			fechaCreacion = instance.pedido.get().createdAt
	// 			instance.dict.set("fechaEntrega", fechaEntrega.format("DD/MM/YYYY"))
	// 			instance.dict.set("horaEntrega", fechaEntrega.format("HH:mm"))
	// 			instance.dict.set("destinatario", destinatario)
	// 			instance.dict.set("domicilio", calleP +" "+ numeroCasa +" COL."+ colonia)
	// 			instance.dict.set("entreCalles", calle1 + " y " + calle2)
	// 			instance.dict.set("referencias", referencias)
	// 			instance.dict.set("comentarioExtra", comentario)
	// 			instance.dict.set("telCasa", telCasa)
	// 			instance.dict.set("telCelular", telCelular)
	// 			instance.dict.set("extension", extension)
	// 		}
	// 		// instance.dict.set("fechaEntrega", fechaEntrega.format("DD/MM/YYYY"))
	// 		// instance.dict.set("horaEntrega", fechaEntrega.format("HH:mm"))
	// 		let fechaCreacion = moment(instance.pedido.get().createdAt)
	// 		instance.dict.set("fechaCreacion", fechaCreacion.format("DD/MM/YYYY") + " " + fechaCreacion.format("HH:mm"))
	//
	// 		let pedidosCancelados = Pedidos.find({estado:5}).fetch()
	// 		for (let pedido of pedidosCancelados) {
	// 			if (pedido._id == instance.pedido.get()._id) {
	// 				instance.dict.set("cancelado",true)
	// 			}
	// 		}
    //     }
    // })

	//Nuevas Subscriptions
	let subRemision = instance.subscribe("simplePublish","Remisiones",{"_id":instance.idRemision()})
	// let subConceptos = instance.subscribe("simplePublish","TiposDePago",{})
	let subPago = instance.subscribe("simplePublish","Pagos",{"idRemision":instance.idRemision()})
	let subProductosRemision = instance.subscribe("simplePublish","PrendasRemision",{"idRemision":instance.idRemision()})
	// let subPrendas = instance.subscribe("simplePublish","Prendas",{})
	// let subTiposDePago = instance.subscribe("simplePublish","TiposDePago",{})
	// let subServicios = instance.subscribe("simplePublish","Servicios",{})
	instance.autorun(function(){
		if(instance.remision()){
			// let subEtiquetas = instance.subscribe('simplePublish', 'Etiquetas', {idSucursal:instance.remision().idSucursal})
			// if(subEtiquetas.ready()){
				let etiqueta = Collections.Etiquetas.findOne({_id: instance.remision().idEtiqueta})
				if(etiqueta){
					instance.dict.set("colorEtiqueta", etiqueta.color)
				}
				instance.dict.set("consecutivoEtiqueta",instance.remision().numeroConsecutivo)
			// }
		}
	})
	
	//Nuevo autorun
	instance.autorun(function(){
		if (subRemision.ready() && subProductosRemision.ready() && subPago.ready()) {

			instance.remision(Collections.Remisiones.findOne())
			instance.productosPedido.set(Collections.PrendasRemision.find().fetch())
			let sumPagos = 0
			let pagos = Collections.Pagos.find().fetch();
			 _.each(pagos,function(v,k){
				let tipo = Collections.TiposDePago.findOne(v.idTipoDePago);
				if(tipo){
					pagos[k].tipoPago=tipo.nombre;
				}
			})
			instance.pagos.set(pagos);

			instance.dict.set("folio", instance.remision().folio)

            // Suscripcion para traer a los usuarios relacionados a la venta
			//No hace falta subscribirse a users para buscar al cajero
            let subCliente = instance.subscribe('simplePublish',"Clientes",{"_id":instance.remision().idCliente})
			let subCajero = instance.subscribe("simplePublish","users",{"_id":instance.remision().createdBy})
            if (subCliente.ready() && subCajero.ready()) {
                if (instance.remision().idCliente)  {
					let clienteNombre = Collections.Clientes.findOne(instance.remision().idCliente).nombre
					let clienteApellido = Collections.Clientes.findOne(instance.remision().idCliente).apellido
					let cliente = Collections.Clientes.findOne(instance.remision().idCliente)
					let clienteCalle = !!cliente.calle ? cliente.calle : ''
					let clienteExterior = !!cliente.numeroExterior ? cliente.numeroExterior : ''
					let clienteColonia = !!cliente.colonia ? cliente.colonia : ''
					let clienteDireccion = `${clienteCalle} ${clienteExterior} ${clienteColonia}`
					instance.dict.set("cliente", clienteNombre + " " + clienteApellido)
					instance.dict.set("clienteDireccion",clienteDireccion)
					instance.dict.set("clienteChofer",cliente.chofer)
					instance.dict.set("telefonoCliente", Collections.Clientes.findOne(instance.remision().idCliente).telefono)
                }
				instance.dict.set("cajero", Collections.users.findOne(instance.remision().createdBy).profile.name)
            }

			instance.productos.set(Collections.Prendas.find().fetch())
			// let subSucursal = instance.subscribe("simplePublish", "Sucursales", {})
			// if (subSucursal.ready()) {
				instance.sucursal.set(Collections.Sucursales.findOne({_id: instance.remision().idSucursal}))
				instance.dict.set("sucursal", instance.sucursal.get().nombre)
				instance.dict.set("direccion", instance.sucursal.get().direccion)
				if (instance.sucursal.get().logo === "tintorama") {
					instance.logo('/logos/tintoramaLogo.png')
				} else {
					instance.logo('/logos/LaundryBox.png')
				}
				// instance.dict.set("infoTicket", instance.sucursal.get().infoTicket)
			// }
			cleanProductos(instance)

			instance.dict.set("total", instance.remision().total)
            instance.dict.set("cargo", instance.remision().cargo)
            instance.dict.set("redondeo", instance.remision().redondeo)
			instance.dict.set("pagoPendiente", instance.remision().adeudo)
			instance.dict.set("fecha", instance.remision().fechaEntrega)

			let fechaCreacion = moment(instance.remision().createdAt)
			instance.dict.set("fechaCreacion", fechaCreacion.format("DD/MM/YYYY") + " " + fechaCreacion.format("HH:mm"))

			//////Funciones de impresion automatica y con teclado///////////////////
			document.onkeypress = function(evt) {
				evt = evt || window.event;
				var charCode = evt.keyCode || evt.which;

				//window.print();window.close();
				if (charCode == 13) {
					let script = "<script>let pageContent = document.querySelector('.page-content');pageContent.style.cssText = 'top: 0; height: 100% !important; width: 100% !important; overflow: inherit; margin-top: 10px';$('.ds-imprimir-btn').hide();$('.agr-nav-fixed').hide();setTimeout(function(){ window.print();window.close(); }, 100);</script>";
					// let navHTML = "<div class='container-fixed js-top-nav'><nav class='agr-nav'><div class='nav-wrapper'><div class='agr-brand-logo'><img class='agr-logo'src='/logos/divinataBlack.jpg'alt='Logo'/></div></div></nav></div>";

					var yourDOCTYPE = "<!DOCTYPE html...";
					var printPreview = window.open('about:blank', 'print_preview');
					var printDocument = printPreview.document;

					printDocument.open();
					printDocument.write(yourDOCTYPE+
						"<html>"+
						// document.documentElement.innerHTML+navHTML+script+
						document.documentElement.innerHTML+script+
						"</html>"
					);
				}
			};
			//Impresion automatica al entrar a la pagina//

			// setTimeout(function(){
			// 	let script = "<script>let pageContent = document.querySelector('.page-content');pageContent.style.cssText = 'top: 0; height: 100% !important; width: 100% !important; overflow: inherit; margin-top: 60px';$('.ds-imprimir-btn').hide();$('.agr-nav-fixed').hide();setTimeout(function(){ window.print();window.close(); }, 100);</script>";
			// 	let navHTML = "<div class='container-fixed js-top-nav'><nav class='agr-nav'><div class='nav-wrapper'><div class='agr-brand-logo'><img class='agr-logo'src='/logos/divinataBlack.jpg'alt='Logo'/></div></div></nav></div>";
			//
			// 	var yourDOCTYPE = "<!DOCTYPE html...";
			// 	var printPreview = window.open('about:blank', 'print_preview');
			// 	var printDocument = printPreview.document;
			//
			// 	printDocument.open();
			// 	printDocument.write(yourDOCTYPE+
			// 		"<html>"+
			// 		document.documentElement.innerHTML+navHTML+script+
			// 		"</html>"
			// 	);
			// }, 2000);
			////////////////////////////////////////////////////////////////////////


		}
	})

})

// instance.autorun(function(){
// 	if (subPedido.ready() && subProductosPedido.ready() && subPago.ready() && subConceptos.ready()) {
//
// 		document.onkeypress = function(evt) {
// 			evt = evt || window.event;
// 			var charCode = evt.keyCode || evt.which;
//
// 			if (charCode == 13) {
// 				let script = "<script>let pageContent = document.querySelector('.page-content');pageContent.style.cssText = 'top: 0; height: 100% !important; width: 100% !important; overflow: inherit; margin-top: 60px';$('.ds-imprimir-btn').hide();$('.agr-nav-fixed').hide();setTimeout(function(){ window.print();window.close(); }, 100);</script>";
// 				let navHTML = "<div class='container-fixed js-top-nav'><nav class='agr-nav'><div class='nav-wrapper'><div class='agr-brand-logo'><img class='agr-logo'src='/logos/divinataBlack.jpg'alt='Logo'/></div></div></nav></div>";
//
// 				var yourDOCTYPE = "<!DOCTYPE html...";
// 				var printPreview = window.open('about:blank', 'print_preview');
// 				var printDocument = printPreview.document;
//
// 				printDocument.open();
// 				printDocument.write(yourDOCTYPE+
// 					"<html>"+
// 					document.documentElement.innerHTML+navHTML+script+
// 					"</html>"
// 				);
// 			}
// 		};
//
// 		setTimeout(function(){
// 			let script = "<script>let pageContent = document.querySelector('.page-content');pageContent.style.cssText = 'top: 0; height: 100% !important; width: 100% !important; overflow: inherit; margin-top: 60px';$('.ds-imprimir-btn').hide();$('.agr-nav-fixed').hide();setTimeout(function(){ window.print();window.close(); }, 100);</script>";
// 			let navHTML = "<div class='container-fixed js-top-nav'><nav class='agr-nav'><div class='nav-wrapper'><div class='agr-brand-logo'><img class='agr-logo'src='/logos/divinataBlack.jpg'alt='Logo'/></div></div></nav></div>";
//
// 			var yourDOCTYPE = "<!DOCTYPE html...";
// 			var printPreview = window.open('about:blank', 'print_preview');
// 			var printDocument = printPreview.document;
//
// 			printDocument.open();
// 			printDocument.write(yourDOCTYPE+
// 				"<html>"+
// 				document.documentElement.innerHTML+navHTML+script+
// 				"</html>"
// 			);
// 		}, 2000);
// 	}
// // });

Template.printTicket.events({
    "click .js-imprimir" (e, instance) {
        e.preventDefault()
		Meteor.call('updateRemision', {_id: FlowRouter.getParam('id')}, {$set:{impreso: true}}, function (error, result) {
			if (error) {
				Materialize.toast('Hubo un error al imprimir', 3000, 'red')
			} else {
				let script = "<script>let pageContent = document.querySelector('.page-content');pageContent.style.cssText = 'top: 0; height: 100% !important; width: 100% !important; overflow: inherit; margin-top: 10px';$('.ds-imprimir-btn').hide();$('.agr-nav-fixed').hide();setTimeout(function(){ window.print();window.close(); }, 100);</script>";
				// let navHTML = "<div class='container-fixed js-top-nav'><nav class='agr-nav'><div class='nav-wrapper'><div class='agr-brand-logo'><img class='agr-logo'src='/logos/divinataBlack.jpg'alt='Logo'/></div></div></nav></div>";

				var yourDOCTYPE = "<!DOCTYPE html...";
				var printPreview = window.open('about:blank', 'print_preview');
				var printDocument = printPreview.document;

				printDocument.open();
				printDocument.write(yourDOCTYPE+
					"<html>"+
					// document.documentElement.innerHTML+navHTML+script+
					document.documentElement.innerHTML+script+
					"</html>"
				);
			}
		})
    },

})
