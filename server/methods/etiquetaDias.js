import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	'autoAsignarEtiqueta' (data) {

		// var key = "happyCount";
		// var obj = {};
		// obj[key] = someValueArray;
		// myArray.push(obj);
		check(data,Object)
		const 	idDia = data.idDia,
				etiquetas = `etiquetas.${idDia}`,
				obj = {
					$set: {}
				}
		obj.$set[etiquetas] = data.idEtiqueta
		Collections.Sucursales.update({_id:data.idSucursal}, obj)
	},
	'autoAsignarEtiquetaUpdate' (data) {
		check(data,Object)
		console.log(data)
		// Collections.Sucursales.insert(data)
	},
})
