import {Collections} from "/lib/collections/schema.js"
import { callMethod } from "/lib/utils/asyncMethod.js"

function MakeCssInline(elementParam) {
    var cloned = $(elementParam).clone();
    $(cloned).find("script").remove();
    $(cloned).find("link").remove();
    $(cloned).find("iframe").remove();
    //
    var domE = $(elementParam).get()[0];
    var domCloned = $(cloned).get()[0];
    //
    var cssText = window.getComputedStyle(domE).cssText;
    $(cloned).attr("style", cssText);
    // children
    var items = domE.getElementsByTagName("*");
    var itemsCloned = domCloned.getElementsByTagName("*");
    for (var i = 0; i < items.length; i++) {
        var domE2 = items[i];
        var cssText2 = window.getComputedStyle(domE2).cssText;
        $(itemsCloned[i]).attr("style", cssText2);
    }
    return domCloned;
};
function printTicket(){
	let script = `<script>
		// let pageContent = document.querySelector('.page-content');
		// pageContent.style.cssText +=
		// 	'top: 0; height: 100% !important; width: 100% !important; overflow: inherit; margin-top: 60px';
		// $('.ds-imprimir-btn').hide();
		// $('.agr-nav-fixed').hide();
		// document.getElementsByClassName('js-printReport')[0].remove()
		setTimeout(function () {
			window.print();
			window.close();
		}, 500);
	</script>`
	// script = "<script>let pageContent = document.querySelector('.page-content');pageContent.style.cssText = 'top: 0; height: 100% !important; width: 100% !important; overflow: inherit; margin-top: 60px';$('.ds-imprimir-btn').hide();$('.agr-nav-fixed').hide();setTimeout(function(){ window.print();window.close(); }, 100);</script>";
	// window.print();
	// window.close();
	let navHTML = "<div><nav><div><div style='width:250px'><img style='height:50px;display:block;margin:auto;' class='agr-logo'src='/logos/LaundryBox.png'alt='Logo'/></div></div></nav></div>";

	var yourDOCTYPE = "<!DOCTYPE html...";
	var printPreview = window.open('about:blank', 'print_preview');
	var printDocument = printPreview.document;
	// console.log(window)
	window.resizeTo(250, 250);

	// console.log($('.open-side-order-content')[0].cloneNode(true))

	var element = $('.tabReporte')[0]
	// let element = $('#__blaze-root')[0]
	// var copy = element.cloneNode(true)
	// // document.getElementsByClassName('.open-side-order-content').appendChild()
	// // copy.appendChild(navHTML)
	// // copyComputedStyle(element, copy);
	// // synchronizeCssStyles(element,copy,true)
	// copyNodeStyle(element,copy)
	copy = MakeCssInline(element)
	// copy.innerHTML
	// copy.style=element.style
	// console.log(element.style)

	printDocument.open();
	printDocument.write(yourDOCTYPE+
		"<html>"+
		// document.documentElement.innerHTML+navHTML+script+
		navHTML+copy.innerHTML+script+
		"</html>"
	);
}

Template.reportes.onCreated(function(){
    const instance = this
    instance.remisionesTab = new ReactiveField(false)
    instance.pagosTab = new ReactiveField(false)
    instance.entregadasTab = new ReactiveField(false)
    instance.sucursales = new ReactiveField()
    instance.selectedBranch = new ReactiveField()
    instance.tipoReporte = new ReactiveField()
    instance.fechaInicio = new ReactiveField()
    instance.fechaFinal = new ReactiveField()
    instance.dataToSearch = new ReactiveField()
    instance.dataReporte = new ReactiveField()
    instance.showTableRemisiones = new ReactiveField(false)
    instance.showTablePagos = new ReactiveField(false)
    instance.showTableEntregadas = new ReactiveField(false)
    instance.nombresClientes = new ReactiveField([])
    instance.dataReportesShow = new ReactiveField([])
    instance.total = new ReactiveField(0)
    instance.user = Meteor.user()
	instance.userRol = instance.user.roles[0] === 'admin' ? 1 : 0 
    
    // let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', {})
    // let sucursalesSub = instance.subscribe('simplePublish', 'Sucursales', {})
    // let pagosSub = instance.subscribe('simplePublish', 'Pagos', {})
    // let clientesSub = instance.subscribe('simplePublish', 'Clientes', {})
    // let	tiposDePagoSub = instance.subscribe('simplePublish', 'TiposDePago', {})
    
    instance.autorun(function(){
        // instance.sucursales(Collections.Sucursales.find().fetch())
        // if (sucursalesSub.ready()) {
			if(instance.userRol){
				instance.sucursales (Collections.Sucursales.find().fetch())
			}else{
				const filter = {}
				filter.$or=[]
				if(instance.user.idSucursal){
					filter.$or.push({_id: instance.user.idSucursal})
				}
				if(instance.user.idSucursal2){
					filter.$or.push({_id: instance.user.idSucursal2})
				}
				instance.sucursales (Collections.Sucursales.find(filter).fetch())
			}
		// }
    })
    
    instance.view.template.__eventMaps[0] = {
        'change .dispSelectSucursales'(e){
            instance.selectedBranch(e.target.value)

        },
        'change .dispSelectTipo'(e){
            instance.tipoReporte(e.target.value)

        },
        'change .js-fechaInicio'(e){
            let fecha = moment(e.target.value)
            instance.fechaInicio(new Date(fecha.format("YYYY MM DD")+ " 00:00:00 " + "GMT-0500"))

        },
        'change .js-fechaFinal'(e){
            let fecha2 = moment(e.target.value)
            instance.fechaFinal(new Date(fecha2.format("YYYY MM DD")+ " 23:59:59 " + "GMT-0500"))

        },
        'click .js-printReport'(e){
            e.preventDefault()
            printTicket()
        },
        async 'click .js-sendReportOptions'(e){
            e.preventDefault()
            instance.showTableRemisiones(false)
            instance.showTablePagos(false)
            instance.showTableEntregadas(false)
            instance.total(0)
            let avanzar = true
            if(instance.selectedBranch() == undefined || instance.selectedBranch() == ""){
                Materialize.toast('Seleccione una sucursal.', 4000, 'red')
                avanzar = false
            }
            if(instance.tipoReporte() == undefined || instance.tipoReporte() == ""){
                Materialize.toast('Seleccione un tipo de reporte.', 4000, 'red')
                avanzar = false
            }
            if(instance.fechaInicio() == undefined || instance.fechaFinal() == undefined || instance.fechaInicio() > instance.fechaFinal()){
                Materialize.toast('Seleccione fechas válidas.', 4000, 'red')
                avanzar = false
            }
            if(avanzar == true){
                instance.dataReportesShow([])
                instance.nombresClientes([])
                instance.dataReporte([])
                const data = {
                    idSucursal: instance.selectedBranch(),
                    tipoReporte: instance.tipoReporte(),
                    fechaInicio: instance.fechaInicio(),
                    fechaFinal: instance.fechaFinal()
                }
                instance.dataToSearch(data)
                try{
                    let result = await callMethod('generarReporte', data)
                    instance.dataReportesShow(result.dataReportesShow)
                    instance.nombresClientes(result.nombresClientes)
                    instance.dataReporte(result.dataReporte)
                    instance.showTableRemisiones(result.showTableRemisiones)
                    instance.showTablePagos(result.showTablePagos)
                    instance.showTableEntregadas(result.showTableEntregadas)
                    instance.total(result.total)
                }catch(error){
                    console.log(error)
                } 
            }
        }
    }
    
    
})
