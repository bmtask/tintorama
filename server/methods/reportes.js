import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";
import { callMethod } from '../../lib/utils/asyncMethod'


Meteor.methods({
    generarReporte(searchData) {
        // check(tipoReporte, String)
        const nombresClientes = [], dataReportesShow = []
        let total = 0, showTableRemisiones = false, showTablePagos = false, showTableEntregadas = false, dataReporte = []
        check(searchData, Object)
        if(searchData.tipoReporte == 'remisiones'){
            dataReporte = Collections.Remisiones.find({
                idSucursal: searchData.idSucursal, 
                createdAt: { $gte: searchData.fechaInicio, $lte: searchData.fechaFinal },
                folio: { $exists: true }
            }, { sort: { folio: 1 }}).fetch()
            
            for (let i of dataReporte) {
                let nombre = Collections.Clientes.find({_id: i.idCliente}).fetch()
                total = total + i.total
                nombresClientes.push(nombre[0].nombre)
            }
            for (let i = 0, max = nombresClientes.length; i < max; i++) {
                const array = [dataReporte[i], nombresClientes[i]]
                dataReportesShow.push(array)
            }
            showTableRemisiones = true
        }else if(searchData.tipoReporte == 'pagos'){
            dataReporte = Collections.Pagos.find({
                idSucursal: searchData.idSucursal, 
                createdAt: {$gte: searchData.fechaInicio, $lte: searchData.fechaFinal}
            }).fetch()
            
            for (let i of dataReporte) {
                const remision = Collections.Remisiones.findOne({_id: i.idRemision})
                if(remision){
                    const remisionFolio = remision.folio,
                    remisionCliente = Collections.Clientes.findOne({_id: remision.idCliente}),
                    tipoDePago = Collections.TiposDePago.findOne({_id: i.idTipoDePago}),
                    array = [remisionFolio,remisionCliente.nombre, tipoDePago ? tipoDePago.nombre : '', i.fecha,i.cantidad]
                    dataReportesShow.push(array)
                    total = total + i.cantidad
                }
            }
            // console.log(dataReportesShow)
            dataReportesShow.sort(function(a, b){
                if(a[0] < b[0]) { return -1 }
                if(a[0] > b[0]) { return 1 }
                return 0
            })
            showTablePagos = true
        } else if(searchData.tipoReporte == 'entregadas'){
            // console.log(searchData)
            let dataReporte = Collections.Remisiones.aggregate([
                {
                    $project: {
                        dateFechaEntregado: {
                            $dateFromString: {
                                dateString: '$fechaEntregada',
                                timezone: 'America/Monterrey'
                            }
                        },
                        idSucursal: 1,
                        entregado: 1,
                        folio: 1,
                        createdAt: 1,
                        fechaEntrega: 1,
                        fechaEntregada: 1,
                        fechaCreacion: 1,
                        total: 1,
                        idCliente: 1
                    }
                },
                {
                    $match:{
                        idSucursal: 'wkCtkPRyofgbfGAQv',
                        entregado: true,
                        folio: { $exists: true },
                        dateFechaEntregado: {$gte: searchData.fechaInicio, $lte: searchData.fechaFinal}
                    }
                },
                { 
                    $sort : { 
                        folio : 1 
                    } 
                }
            ])
            // console.log(dataReporte)

            // dataReporte = Collections.Remisiones.find({
            //     entregado: true,
            //     idSucursal: searchData.idSucursal, 
            //     createdAt: {$gte: searchData.fechaInicio, $lte: searchData.fechaFinal},
            //     folio: { $exists: true }
            // }, { sort: { folio: 1 }}).fetch()
            
            for (let i of dataReporte) {
                let nombre = Collections.Clientes.find({_id: i.idCliente}).fetch()
                total = total + i.total
                nombresClientes.push(nombre[0].nombre)
            }
            for (let i = 0, max = nombresClientes.length; i < max; i++) {
                const array = [dataReporte[i], nombresClientes[i]]
                dataReportesShow.push(array)
            }
            showTableEntregadas = true
        }
        return {
            dataReporte, 
            nombresClientes, 
            dataReportesShow,
            total, 
            showTableRemisiones, 
            showTablePagos, 
            showTableEntregadas
        }
    }
})