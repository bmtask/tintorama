export function downloadExcel(tableID){
	const table = findOwnContext($("#"+tableID)[0])
	const selector = table.tabular.selector
	const collection = table.tabular.collection.get()._name
	const columns = table.tabular.options.get().columns
	const joins = table.tabular.options.get().joins
	let project = {}
	project._id=0
	_.each(columns,function(v,k){
		project[v.title]={ $ifNull: [ "$"+v.data, "" ] }
	})
	var nameFile = tableID+'.csv';
	let params ={
		col: collection,
		selector: selector,
		joins: joins,
		aggregate:[
			{
				$project:project
			},
		]
	}
	Meteor.call('downloadExcel',params, function(err, fileContent) {
		if(err){
			console.log(err);
		}else
		if(fileContent){
			var blob = new Blob([fileContent], {type: "text/plain;charset=utf-8"});
			saveAs(blob, nameFile);
		}
	});
}