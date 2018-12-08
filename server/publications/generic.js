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

Meteor.publish('simplePublish1', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish2', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish3', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish4', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish5', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish6', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish7', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish8', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish9', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish10', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish11', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish12', function (collection, query, projection, joins) {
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

Meteor.publish('simplePublish13', function (collection, query, projection, joins) {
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