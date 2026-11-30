const campo = document.querySelector("#campo-tarea");
const botonAgregar = document.querySelector("#btn-agregar");
const mensajeError = document.querySelector("#error");
const lista = document.querySelector("#lista");
const contadores = document.querySelector("#contadores");
const barra = document.querySelector("#barra-progreso");
const textoProgreso = document.querySelector("#texto-progreso");
const vacio = document.querySelector("#vacio");

function actualizarProgreso() {
  const total = lista.querySelectorAll("li").length;
  const completadas = lista.querySelectorAll("li.completada").length;
  const pendientes = total - completadas;

  let porcentaje = 0;
  if (total > 0) {
    porcentaje = Math.round((completadas / total) * 100);
  }

  contadores.textContent =
    "Total: " + total + " | Completadas: " + completadas + " | Pendientes: " + pendientes;
  barra.style.width = porcentaje + "%";
  textoProgreso.textContent = porcentaje + " % completado";

  vacio.hidden = total > 0;
}

function agregarTarea() {
  const texto = campo.value.trim();

  if (texto === "") {
    mensajeError.textContent = "Escribe una tarea antes de agregar.";
    return;
  }

  mensajeError.textContent = "";

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = texto;

  const acciones = document.createElement("div");

  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "Completar";
  btnCompletar.classList.add("btn-completar");

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.classList.add("btn-eliminar");

  acciones.append(btnCompletar, btnEliminar);
  li.append(span, acciones);
  lista.append(li);

  campo.value = "";
  actualizarProgreso();
}

botonAgregar.addEventListener("click", agregarTarea);

campo.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    agregarTarea();
  }
});


lista.addEventListener("click", function (evento) {
  const boton = evento.target;
  const li = boton.closest("li");


  if (boton.classList.contains("btn-completar")) {
    const estaCompletada = li.classList.toggle("completada");
    boton.textContent = estaCompletada ? "Desmarcar" : "Completar";
  }

  if (boton.classList.contains("btn-eliminar")) {
    li.remove();
  }

  actualizarProgreso();
});

actualizarProgreso();

