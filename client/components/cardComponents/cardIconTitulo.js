Template.cardIconTitulo.events({
    'mouseenter .card-outline' (e, instance) {
        e.preventDefault()
        if (this.options.onHover) {
            e.currentTarget.children[0].classList.add('on-hover-show')
        }
    },
    'mouseleave .card-outline' (e, instance) {
        e.preventDefault()
        if (this.options.onHover) {
            e.currentTarget.children[0].classList.remove('on-hover-show')
        }
    },
})
