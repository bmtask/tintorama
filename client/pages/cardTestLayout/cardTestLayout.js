Template.cardTestLayout.onCreated(function () {
	const instance = this
	instance.layoutOptions = new ReactiveField({
		titleOptions: {
			template	: "simpleListTitle",
			title		: "Test Cards List",
		},
		tabOptions: {
			tabs: [
				{
					selector		: "js-tab-cards",
					tabId			: "tab-cards",
					title			: "Cards",
					contentType		: "cards",
					collection		: "Deportes",
					query			: {
						nombre: {
							$in: [
								"Basket",
								"Fut",
							]
						}
					},
					projection		: {},
					searchFields	: [
						"nombre",
					],
					contentOptions: {
						cardEventClass		: "andoni-prueba-aal",
						circleColor			: "#AD1457",
						iconType			: true,
						iconName			: 'android',
						iconHeight			: '36px',
						iconColor			: '#ccff90',
						titleFontSize		: '15px',
						titleFont			: "'Open Sans', sans-serif",
						titleFontWeight		: 'lighter',
						titleColor			: 'brown',
						onHover				: true,
						onHoverCircleColor	: '#0091ea',
						onHoverIcontype		: false,
						onHoverIconName		: 'snowflake-o',
						onHoverIconHeight	: '25px',
						onHoverIconColor	: '#8BC34A',
						onHoverEventClass	: 'andoni-prueba-edit-aal',
						subTitleFontSize	: '10px',
						subTitleFontWeight	: 'bold',
						subTitleColor		: '#4DD0E1',
						containerClass		: '.card-list-klass-2',
						cardTitle			: "nombre",
						cardSubtitle		: "jugadores",
						cardId				: "_id",
						cardSearch			: "js-card-test-search",
						cardAdd				: "js-card-test-add",
					},
					modalOptions: {
						selector			: "js-modal-test",
						columnType			: "single",
						titulo				: "Test Title",
						textContent			: "¿Deseas hacer algo?",
						cancelarSelector	: "js-modal-test-cancelar",
						aceptarSelector		: "js-modal-test-aceptar",
						openOptions			: {},
						closeOptions		: {},
						autoForm			: {
							schema				: "nuevoDeporte",
							schemaUpdate		: "nuevoDeporte",
							id					: "autoFormNuevoDeporte",
							collection			: "Deportes",
							method				: "autoFormInsert",
							methodUpdate		: "autoFormUpdate",
							omitFields			: "",
							omitFieldsUpdate	: ["cosa"],
							reset				: true,
							submitClass			: "js-nuevo-deporte-submit",
							fields				: [
								"nombre",
								"jugadores",
							],
						},
					},
				},
				{
					selector	: "js-tab-table",
					tabId		: "tab-table",
					title		: "Table",
					contentType	: "table",
					contentOptions: {
						table			: "Deportes",
						id				: "DeportesList",
						selector		: {},
						tabularOptions	: {
							addBtn: 'js-tabular-add-deporte',
						}
					},
				},
			],
		},
	})
})
