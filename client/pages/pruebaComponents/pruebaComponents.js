Template.componentsPrueba.onCreated(function () {
    const instance = this
    instance.card1Options = new ReactiveVar ()
    instance.card2Options = new ReactiveVar ()
    instance.cardPerfilOptions = new ReactiveVar()
    instance.cardUserOptions = new ReactiveVar ()
    const card1Settings = {
        // Clase de js para tarjeta
        cardEventClass:"andoni-prueba-aal",
        // Color de circulo detras de icono
        circleColor:"#ad1457",
        // Especificacion de icono tarjeta
        // Tipo de icono (true= material-icons; false=fontawesome)
        iconType:true,
        iconName:'android',
        iconHeight:'36px',
        iconColor:'#ccff90',
        // Especificaciones de titulo
        titleFontSize:'15px',
        titleFont:"'Open Sans', sans-serif",
        titleFontWeight:'lighter',
        titleColor:'brown',
        // Declaracion de si tendra elemento on hover y su Especificacion
        onHover:true,
        onHoverCircleColor:'#0091ea',
        onHoverIcontype:false,
        onHoverIconName:'snowflake-o',
        onHoverIconHeight:'25px',
        onHoverIconColor:'#8bc34a',
        onHoverEventClass:'andoni-prueba-edit-aal',
        // Especificaciones de subtitulo
        subTitleFontSize:'10px',
        subTitleFontWeight:'bold',
        subTitleColor:'#4dd0e1',
        // En caso de tener mas de una tarjeta en la misma vista utilizar containerClass que es la clase
        // del elemento justo encima de la tarjeta
        containerClass:'.card1class'
    }
    // Muestra de otra tarjeta con distintas caracteristicas
    const card2Settings = {
        cardEventClass:"andoni-prueba-aal",
        circleColor:"#3d5afe",
        iconType:true,
        iconName:'android',
        iconHeight:'30px',
        iconColor:'#1de9b6',
        titleFontSize:'15px',
        titleFont:"'Open Sans', sans-serif",
        titleFontWeight:'normal',
        onHover:true,
        onHoverCircleColor:'#aeea00',
        onHoverIcontype:false,
        onHoverIconName:'snowflake-o',
        onHoverIconHeight:'25px',
        onHoverIconColor:'#ffd600',
        onHoverEventClass:'andoni-prueba-edit-aal',
        subTitleFontSize:'10px',
        subTitleFontWeight:'lighter',
        containerClass:'.card2class'
    }
    const cardPerfilSettings = {
        // Especificaciones de titulo
        titleFontSize:'30px',
        titleFont:"'Open Sans', sans-serif",
        titleFontWeight:"",
        titleColor:'brown',
        // Especificaciones de subtitulo
        subTitleFontSize:'20px',
        subTitleFont:"'Merriweather Sans', sans-serif",
        subTitleFontWeight:'lighter',
        subTitleColor:'#4dd0e1',
        // Color boton
        circleColor:"#1de9b6",
        // Especificaciones de icono adentro del boton
        iconType:true,
        iconName:'android',
        iconHeight:'24px',
        iconColor:'#f48fb1',
        // Clase de javascript para evento en boton
        eventClass:'custom-action-aal',
        // En caso de tener mas de una tarjeta en la misma vista utilizar containerClass que es la clase
        // del elemento justo encima de la tarjeta
        containerClass:'.cardDetalle1'

    }


    const cardUserSettings = {
        // Especificaciones de titulo
        titleFontSize:'20px',
        titleFont:"'Open Sans', sans-serif",
        titleFontWeight:"normal",
        titleColor:'blue',
        // Especificaciones de subtitulo
        subTitleFontSize:'10px',
        subTitleFont:"'Open Sans', sans-serif",
        subTitleFontWeight:'bold',
        subTitleColor:'orange',
        // Especificaciones de id
        idFontSize:'12px',
        idFont:"'Open Sans', sans-serif",
        idFontWeight:'bold',
        idColor:'purple',
        // Color Boton
        circleColor:"#c51162",
        // Especificaciones icono dentro de boton
        iconType:true,
        iconName:'android',
        iconHeight:'30px',
        iconColor:'#80deea',
        // Especificaciones icono de perfil
        profileIconType:true,
        profileIconName:'android',
        profileIconHeight:'60px',
        profileIconColor:'#689f38',
        // Clase de javascript para evento en boton
        eventClass:'user-custom-action-aal',
        // En caso de tener mas de una tarjeta en la misma vista utilizar containerClass que es la clase
        // del elemento justo encima de la tarjeta
        containerClass:'.cardUser1'

    }
    instance.card1Options.set(card1Settings)
    instance.card2Options.set(card2Settings)
    instance.cardPerfilOptions.set(cardPerfilSettings)
    instance.cardUserOptions.set(cardUserSettings)
})
