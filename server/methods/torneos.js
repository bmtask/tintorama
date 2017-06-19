import { Schemas, Collections } from "/lib/collections/schema"
import { serverSessions } from "/server/server"

Meteor.methods({
    autoFormEquipoTorneo(doc){
        check(doc, Object)
		let collection = doc.collection,
			schema = doc.schema,
            id = doc.id
		delete doc.collection
		delete doc.schema
		check(doc, Schemas[schema])
        Collections.Torneos.update({_id:doc.id},{$addToSet:{
            equipos:doc.equipos
        }})
    },
    updateEquipoTorneo(id,equipoId){
        check(id, String)
        check(equipoId, String)
        return Collections.Torneos.update(id,{
			$pullAll:{
				equipos:[equipoId]
			}
		});
    }
});
