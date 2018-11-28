export const tooltip = (target, options) => {
	if (!target) {
		console.warn('Favor de incluir elemento para tooltip')
		return false
	} else {
		let tool = new HTML5TooltipUIComponent
		tool.set(__.assignIn(options, { target }))
		target.addEventListener('mouseenter', function () {
			tool.show()
		})
		target.addEventListener('mouseleave', function () {
			tool.hide()
		})
		if (options.removeOnClick) {
			target.addEventListener('click', function () {
				tool.unmount()
			})
		}
		tool.mount()
	}
}
