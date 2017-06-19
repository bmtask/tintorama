export const callMethod = (name, ...args) => {
	return new Promise ((resolve, reject) => {
		Meteor.call(name, ...args, (callError, callResult) => {
			if (callError) {
				reject(callError)
			}
			if (callResult) {
				resolve(callResult)
			}
		})
	})
}

export const callPromise = (methodName, ...args) => {
	return new Promise ((resolve, reject) => {
		methodName(...args, (callError, callResult) => {
			if (callError) {
				reject(callError)
			}
			if (callResult) {
				resolve(callResult)
			}
		})
	})
}

/*
import { callMethod } from "/lib/utils/asyncMethod"

async function cancelCall () {
	let result = await callMethod ('updatePedido', id, doc)
	if (!result.reason) {
		$('.js-modal-confirm').closeModal(instance.modalOptions())
		Materialize.toast('Pedido cancelado exitósamente', 2500, 'proyecto-toast-positive')
		instance.dict.set('pedidosSelector', selector)
	} else {
		$('.js-modal-confirm').closeModal(instance.modalOptions())
		Materialize.toast('Hubo un error al cancelar el pedido', 3500, 'proyecto-toast-negative')
		instance.dict.set('pedidosSelector', selector)
	}
}
cancelCall ()
*/
