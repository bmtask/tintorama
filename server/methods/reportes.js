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
            showTablePagos = true
        } else if(searchData.tipoReporte == 'entregadas'){
            dataReporte = Collections.Remisiones.find({
                entregado: true,
                idSucursal: searchData.idSucursal, 
                createdAt: {$gte: searchData.fechaInicio, $lte: searchData.fechaFinal},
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