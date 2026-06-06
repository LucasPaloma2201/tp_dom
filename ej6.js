// Seleccionar por id
const tarjeta   = document.getElementById("tarjeta");
const btnToggle = document.getElementById("btnToggle");

// Al hacer clic en el boton
btnToggle.addEventListener("click", function () {

  // Alternar la clase oculto en la tarjeta
  tarjeta.classList.toggle("oculto");

  // Cambiar el texto del boton segun el estado
  if (tarjeta.classList.contains("oculto")) {
    btnToggle.textContent = "Mostrar";
  } else {
    btnToggle.textContent = "Ocultar";
  }

});