import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	//REMISIONES
	'createRemision' (data) {
		check(data,Schemas.Remision);
		return Collections.Remisiones.insert(data);
	},
	'updateRemision' (id,data) {
		check(id,Object);
		check(data,Schemas.Remision);
		return Collections.Remisiones.update(id, data);
	},
	'deleteRemision' (data) {
		check(data,Object);
		return Collections.Remisiones.update(data, {
			$set:{
				cancelado:1
			}
		})
		// return Collections.Remisiones.remove(data);
	},
	//PRENDAS EN REMISIONES
	'createPrendaRemision' (data) {
		check(data,Schemas.PrendaRemision);
		return Collections.PrendasRemision.insert(data);
	},
	'updatePrendaRemision' (id, data) {
		check(id, Object);
		check(data, Schemas.PrendaRemision);
		return Collections.PrendasRemision.update(id, data);
	},
	'deletePrendaRemision' (data) {
		check(data, Object);
		return Collections.PrendasRemision.remove(data);
	},
	// EDICION DE COMENTARIOS DE CLIENTE
	'updateNotaCliente' (id, data) {
		check(id, Object)
		check(data, Object)
		return Collections.Clientes.update(id, data)
	},
	// EDICION DE CONSECUTIVOS
	// ETIQUETA
	'updateEtiqueta' (id, data) {
		check(id, Object)
		check(data, Schemas.Etiqueta)
		return Collections.Etiquetas.update(id, data)
	},
	// SUCURSAL
	'updateSucursal' (id, data) {
		check(id, Object)
		check(data, Schemas.Sucursal)
		return Collections.Sucursales.update(id, data)
	},
	'verifyPassword' (id, data, concepto) {
		check(data, String)
		check(id, Object)
		check(concepto, String)
		switch (concepto) {
			case 'devolucion':
			if (data=="DEVREM") {
				return true
			} else {
				throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
			}
				break;
			case 'cancelar':
				if (data=="canrem") {
					return true
				} else {
					throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
				}
					break;
			case 'reimpresion':
				if (data=="imprimir1") {
					return true
				} else {
					throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
				}
					break;
			case 'edicion':
				if (data=="modrem") {
						return true
					} else {
						throw new Meteor.Error("Contraseña Equivocada", 'Contraseña Equivocada')
					}
						break;
			default:
		}
	},
	'checkFacturado'(idRemision){
		check(idRemision, String)
		let currentFactura = Collections.Remisiones.findOne(idRemision)
		if (currentFactura.facturado == undefined || currentFactura.facturado == false) {
			return false
		} else {
			let linksFactura = {
				xml:currentFactura.archivosFactura.xmlPath,
				pdf:currentFactura.archivosFactura.pdfPath
			}
			return linksFactura
		}
	}
});
