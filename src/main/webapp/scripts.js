let saldo = 0.0;
let divisa = "€";
const tasaCambio = 1.16; // 1€ = 1.16$


function actualizarSaldo() {
  // Muestra el saldo con 2 decimales
  document.getElementById("saldo").textContent = saldo.toFixed(2);
  document.getElementById("divisa").textContent = divisa;
}

function registrar(texto) {
  // Añade una entrada al registro de acciones
  const ul = document.getElementById("registro");
  const li = document.createElement("li");
  li.textContent = texto;
  ul.appendChild(li);
}

function confirmado() {
  // Mensaje de error si no se marca la casilla 
  const chk = document.getElementById("confirmar");
  if (!chk.checked) {
    alert("Debes aceptar las condiciones para operar.");
    return false;
  }
  return true;
}

/* FUNCIONES PRINCIPALES */
function ingresar() {
  if (!confirmado()) return;
  const v = parseFloat(document.getElementById("cantidadIngreso").value);
  if (isNaN(v) || v <= 0) {
    alert("Introduce una cantidad válida (> 0).");
    return;
  }
  saldo += v;
  actualizarSaldo();
  registrar("Ingreso de " + v.toFixed(2) + divisa);
}

function retirar() {
  if (!confirmado()) return;
  const v = parseFloat(document.getElementById("cantidadRetiro").value);
  if (isNaN(v) || v <= 0) {
    alert("Introduce una cantidad válida (> 0).");
    return;
  }
  if (v > saldo) {
    alert("Saldo insuficiente.");
    return;
  }
  saldo -= v;
  actualizarSaldo();
  registrar("Retirada de " + v.toFixed(2) + divisa);
}

function invertir() {
  const v = parseFloat(document.getElementById("cantidadInversion").value);
  const lista = document.getElementById("listaInversion");
  lista.innerHTML = ""; // limpiamos resultados

  if (isNaN(v) || v <= 0) {
    alert("Introduce una cantidad válida (> 0).");
    return;
  }
  if (v > saldo) {
    alert("No puedes invertir más de tu saldo actual.");
    return;
  }

  // Interés mensual 
  const interes = (v < 1000) ? 0.01 : 0.025;
  let total = v;
  for (let mes = 1; mes <= 12; mes++) {
    total = total + total * interes;
    const li = document.createElement("li");
    li.textContent = "Mes " + mes + ": " + total.toFixed(2) + divisa;
    lista.appendChild(li);
  }

  registrar("Consulta de invertir " + v.toFixed(2) + divisa);
}

function cambiarDivisa() {
  // Esto evita el que no se pueda repetir el cambio de la misma divisa
  if (divisa === "€") {
    divisa = "$";
    saldo = saldo * tasaCambio;
    registrar("Cambio de divisa a dólares");
  } else {
    divisa = "€";
    saldo = saldo / tasaCambio;
    registrar("Cambio de divisa a euros");
  }
  actualizarSaldo();
}

function cambiarNombre() {
  const nombre = document.getElementById("nombreUsuario").value;
  if (nombre.trim() !== "") {
    document.getElementById("titulo").textContent = nombre;
  }
}


  actualizarSaldo();

  // Botones
  document.getElementById("Ingresar").addEventListener("click", ingresar);
  document.getElementById("Retirar").addEventListener("click", retirar);
  document.getElementById("Invertir").addEventListener("click", invertir);
  document.getElementById("CambiarDivisa").addEventListener("click", cambiarDivisa);
  document.getElementById("CambiarNombre").addEventListener("click", cambiarNombre);
