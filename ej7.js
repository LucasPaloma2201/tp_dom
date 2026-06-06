// Seleccionar por id
const inpNombre   = document.getElementById("inpNombre");
const inpProfesion = document.getElementById("inpProfesion");
const inpColor    = document.getElementById("inpColor");
const btnGenerar  = document.getElementById("btnGenerar");
const resultados  = document.getElementById("resultados");
const avisoP      = document.getElementById("avisoP");

// Al hacer clic en Generar tarjeta
btnGenerar.addEventListener("click", function () {

  // Leer los valores ingresados
  const nombre    = inpNombre.value.trim();
  const profesion = inpProfesion.value.trim();
  const color     = inpColor.value;

  // Validar que nombre y profesion no esten vacios
  if (nombre === "" || profesion === "") {
    avisoP.textContent = "⚠️ Completa nombre y profesion.";
    return;
  }

  // Limpiar el aviso
  avisoP.textContent = "";

  // Crear la tarjeta
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");
  tarjeta.style.borderLeft = "6px solid " + color;

  // Crear el h3 con el nombre
  const h3 = document.createElement("h3");
  h3.textContent = nombre;

  // Crear el p con la profesion
  const p = document.createElement("p");
  p.textContent = profesion;

  // Crear el boton Eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar tarjeta";
  btnEliminar.classList.add("btnEliminar");

  // Al hacer clic en Eliminar borrar la tarjeta
  btnEliminar.addEventListener("click", function () {
    tarjeta.remove();
  });

  // Armar la tarjeta
  tarjeta.appendChild(h3);
  tarjeta.appendChild(p);
  tarjeta.appendChild(btnEliminar);

  // Insertar la tarjeta en resultados
  resultados.appendChild(tarjeta);

  // Limpiar los campos
  inpNombre.value = "";
  inpProfesion.value = "";

});