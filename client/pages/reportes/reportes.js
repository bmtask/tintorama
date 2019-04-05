import {Collections} from "/lib/collections/schema.js"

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
    
    let remisionesSub = instance.subscribe('simplePublish', 'Remisiones', {})
    let sucursalesSub = instance.subscribe('simplePublish', 'Sucursales', {})
    let pagosSub = instance.subscribe('simplePublish', 'Pagos', {})
    let clientesSub = instance.subscribe('simplePublish', 'Clientes', {})
    let	tiposDePagoSub = instance.subscribe('simplePublish', 'TiposDePago', {})
    
    instance.autorun(function(){
        // instance.sucursales(Collections.Sucursales.find().fetch())
        if (sucursalesSub.ready()) {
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
		}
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
        'click .js-sendReportOptions'(e){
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
                if(instance.dataToSearch().tipoReporte == 'remisiones'){
                    instance.dataReporte(Collections.Remisiones.find({idSucursal: data.idSucursal, createdAt: {$gte: data.fechaInicio, $lte: data.fechaFinal}}).fetch())
                    
                    for (let i of instance.dataReporte()) {
                        let nombre = Collections.Clientes.find({_id: i.idCliente}).fetch()
                        instance.total(instance.total() + i.total)
                        instance.nombresClientes().push(nombre[0].nombre)
                    }
                    for (let i = 0, max = instance.nombresClientes().length; i < max; i++) {
                        const array = [instance.dataReporte()[i],instance.nombresClientes()[i]]
                        instance.dataReportesShow().push(array)
                    }
                    instance.showTableRemisiones(true)
                }else if(instance.dataToSearch().tipoReporte == 'pagos'){
                    instance.dataReporte(Collections.Pagos.find({idSucursal: data.idSucursal, createdAt: {$gte: data.fechaInicio, $lte: data.fechaFinal}}).fetch())
                    
                    for (let i of instance.dataReporte()) {
                        const remision = Collections.Remisiones.findOne({_id: i.idRemision})
                        if(remision){
                            const remisionFolio = remision.folio,
                            remisionCliente = Collections.Clientes.findOne({_id: remision.idCliente}),
                            tipoDePago = Collections.TiposDePago.findOne({_id: i.idTipoDePago}),
                            array = [remisionFolio,remisionCliente.nombre,tipoDePago.nombre,i.fecha,i.cantidad]
                            instance.dataReportesShow().push(array)
                            instance.total(instance.total() + i.cantidad)
                        }
                    }
                    instance.showTablePagos(true)
                } else if(instance.dataToSearch().tipoReporte == 'entregadas'){
                    instance.dataReporte(Collections.Remisiones.find({entregado: true,idSucursal: data.idSucursal, createdAt: {$gte: data.fechaInicio, $lte: data.fechaFinal}}).fetch())
                    
                    for (let i of instance.dataReporte()) {
                        let nombre = Collections.Clientes.find({_id: i.idCliente}).fetch()
                        instance.total(instance.total() + i.total)
                        instance.nombresClientes().push(nombre[0].nombre)
                    }
                    for (let i = 0, max = instance.nombresClientes().length; i < max; i++) {
                        const array = [instance.dataReporte()[i],instance.nombresClientes()[i]]
                        instance.dataReportesShow().push(array)
                    }
                    instance.showTableEntregadas(true)
                }
            }
        }
    }
    
    
})
