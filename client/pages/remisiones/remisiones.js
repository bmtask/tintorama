import {Collections} from "/lib/collections/schema.js"
import MaterialDateTimePicker from 'material-datetime-picker';

Template.remisiones.onRendered(function () {
	const instance = this
	//Date time picker
	$('.datepicker').pickadate({
		selectMonths: true, // Creates a dropdown to control month
		selectYears: 15 // Creates a dropdown of 15 years to control year
	})
	const input = document.querySelector('.datetimepicker');
	const picker = new MaterialDateTimePicker({
			container: $(instance.find(".datetimepicker-holder")).parent().parent().parent().parent()[0]
		})
	.on('submit', (val) => {
		input.value = val.format("YYYY-MM-DD HH:mm");
	});
	// Meteor.defer(() => {
	// 	input.addEventListener('click', () => picker.open() || picker.set(moment()));
	// });
	instance.picker = picker;
})

Template.remisiones.onCreated(function () {
	const instance = this
	instance.date = moment().format('DD/MMMM/YYYY')
	instance.aceptado = new ReactiveField(false)
	instance.operador = new ReactiveField(Meteor.user().profile.name);
	instance.idCliente = new ReactiveField()
	instance.prenda = new ReactiveField()
	instance.idPrenda = new ReactiveField()
	instance.idCat = new ReactiveField()
	instance.clienteSeleccionado = new ReactiveField()
	instance.tableBuscarClientes = new ReactiveField({})
	instance.tableBuscarPrendas = new ReactiveField({})
	instance.catalyzer = new ReactiveField(0)
	instance.formData = new ReactiveField({
		numPrendas		: 0,
		fechaEntrega	: "Elegir Servicio",
		categoria		: { nombre: "Seleccionar Grupo" },
		prenda			: { clave: "--", nombre: "Seleccionar Prenda", precio: 0, cantidad: 0 },
		cantidad		: 1,
		piezas			: 0,
	})
	instance.autorun(function () {
		let data={_id:FlowRouter.getParam('id')},
			clientesSub = instance.subscribe('simplePublish', 'Clientes', {}),
			categoriasSub = instance.subscribe('simplePublish', 'Categorias', {}),
			prendasSub = instance.subscribe('simplePublish', 'Prendas', {})
		if (clientesSub.ready()&&categoriasSub.ready()&&prendasSub.ready()) {
			if (instance.idCliente()) {
				instance.clienteSeleccionado(Collections.Clientes.findOne(instance.idCliente()))
			}
		}
	})
	instance.autorun(function () {
		instance.precioNumeral = function () {
			instance.catalyzer()
			return numeral(instance.formData().prenda.precio*instance.formData().cantidad).format('$0,0.00')
		}
	})
})

Template.remisiones.events({
	'click .js-nuevo-cliente' (e, instance) {
		e.preventDefault()
		FlowRouter.go('clientes')
	},
	'click .js-buscar-cliente' (e, instance) {
		e.preventDefault()
		 $('#buscarClienteModal').openModal({});
	},
	'click .js-buscar-cliente-cancel' (e, instance) {
		e.preventDefault()
		$('#buscarClienteModal').closeModal({})
	},
	'click .js-seleccionar-cliente' (e, instance) {
		e.preventDefault()
		const context = findOwnContext(e.target),
			idC = context.data.self._id
		instance.idCliente({_id:idC})
		$('#buscarClienteModal').closeModal({})
	},
	'keyup .js-select-grupo' (e, instance) {
		e.preventDefault()
		const siglasCat = $('.js-select-grupo').val().toUpperCase()
		if (e.which === 13&&siglasCat.length === 3) {
			const cat = Collections.Categorias.findOne({sigla:siglasCat})
			if (cat) {
				instance.idCat({idCategoria:cat._id})
				instance.formData().categoria = Collections.Categorias.findOne({_id:cat._id})
				$('#buscarPrendaModal').openModal({});
			} else {
				Materialize.toast('Las siglas no coinciden con alguna categoria existente.', 3000, 'red')
			}
		}
	},
	'click .js-buscar-prenda-cancel' (e, instance) {
		e.preventDefault()
		$('#buscarPrendaModal').closeModal({})
	},
	'click .js-seleccionar-prenda' (e, instance) {
		e.preventDefault()
		const context = findOwnContext(e.target),
			idP = context.data.self._id,
			catal = instance.catalyzer()
		instance.catalyzer(catal+1)
		instance.idPrenda({_id:idP})
		instance.prenda(Collections.Prendas.findOne({_id:instance.idPrenda()}))
		instance.formData().prenda = Collections.Prendas.findOne({_id:idP})
		document.querySelector('.js-cantidad-servicio').value = 1
		instance.formData().piezas = instance.formData().prenda.cantidad*instance.formData().cantidad
		$('#buscarPrendaModal').closeModal({})
	},
	'keyup .js-cantidad-servicio' (e, instance) {
		e.preventDefault()
		const catal = instance.catalyzer()
		instance.catalyzer(catal+1)
		instance.formData().cantidad = document.querySelector('.js-cantidad-servicio').value
	}
})
