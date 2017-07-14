import { Collections, Schemas, TabularTables } from "/lib/collections/schema.js";

Meteor.methods({
	'eliminarPrenda' (data) {
		check(data,Object)
		Collections.Prendas.remove(data)
	},
	'eliminarCategoria'(data){
		check(data,Object)
		const prendas = Collections.Prendas.find().fetch(),
			catEliminar = data._id,
			objCategorias = []
		for (x of prendas) {
			objCategorias.push(x.idCategoria)
		}
		let erasable = true
		for (x of objCategorias) {
			if (x.indexOf(catEliminar)!=-1) {
				erasable = false
				break;
			}
		}
		if (erasable) {
			Collections.Categorias.remove(catEliminar)
		} else {
			throw new Meteor.Error("En Uso", 'Alguna prenda aun sigue asignada a esta categoria.')
		}
	},
})
