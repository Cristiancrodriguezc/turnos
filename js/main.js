document.getElementById('registration-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const entity = document.querySelector('input[name="entity"]:checked');
  if (!entity) {
    alert('Por favor seleccione una entidad.');
    return;
  }
  if (entity.value === 'weekdays') {
    window.location.href = './servicios/lunes_viernes.html';
  } else if (entity.value === 'saturday') {
    window.location.href = './servicios/sabado.html'; // Cambia el nombre si tu archivo es diferente
  }
});