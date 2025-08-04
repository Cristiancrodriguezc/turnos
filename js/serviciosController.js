document.getElementById('btn-atras').addEventListener('click', function() {
  // Lógica para ir atrás
  window.history.back();
});

document.getElementById('servicios-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const servicioSeleccionado = document.querySelector('input[name="servicio"]:checked');
  if (servicioSeleccionado) {
    alert("Servicio seleccionado: " + servicioSeleccionado.value);
    // Aquí puedes redirigir o guardar la selección
  } else {
    alert("Por favor selecciona un servicio.");
  }
});