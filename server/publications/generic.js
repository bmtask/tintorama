import { Schemas, Collections } from "/lib/collections/schema"

Meteor.publish('simplePublish', function (collection, query, projection, joins) {
	check(collection, String)
	check(query, Match.Optional(Object))
	check(projection, Match.Optional(Object))
	check(joins, Match.Optional(Array))
	if (!joins) {
		return Collections[collection].find(query || {}, projection || {})
	} else {
		const pipeline = []
		__.forEach(joins, (val, key, col) => {
			pipeline.push({
				$lookup: __.pick(val, ['from', 'localField', 'foreignField', 'as']),
			})
			if (val.unwind) {
				pipeline.push({
					$unwind: {
						path: `$${val.as}`,
						preserveNullAndEmptyArrays: true,
					}
				})
			}
		})
		pipeline.push({ $match: query })
		ReactiveAggregate(this, Collections[collection], pipeline)
	}
})
