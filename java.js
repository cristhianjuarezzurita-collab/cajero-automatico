// ======================================
// CONFIGURACION DE LA CUENTA
// ======================================

let saldo = 2500;

// Cambia estos valores segun tu CI
const digMasSignificativoCI = 0;
const digMenosSignificativoCI = 1;

const retiroMinimo = 50 + digMasSignificativoCI;
const retiroMaximo = 1000 * digMenosSignificativoCI;
const comision = 0;


// ======================================
// CONECTAR ELEMENTOS HTML
// ======================================

const campoImporte = document.getElementById("importe");

const botonRetirar = document.getElementById("btnRetirar");

const botones = document.querySelectorAll(".btn-monto");

const mensaje = document.getElementById("mensaje");


// ======================================
// FORMATO DE DINERO
// ======================================

function dinero(cantidad) {
    return "Bs " + cantidad.toLocaleString("es-BO");
}


// ======================================
// ACTUALIZAR SALDO
// ======================================

function actualizarSaldo() {

    document.getElementById("saldo").textContent = dinero(saldo);

    document.getElementById("saldoFinal").textContent = dinero(saldo);

    document.getElementById("minimo").textContent = dinero(retiroMinimo);

    document.getElementById("maximo").textContent = dinero(retiroMaximo);

    document.getElementById("comision").textContent = dinero(comision);

}


// ======================================
// MOSTRAR MENSAJES
// ======================================

function mostrarMensaje(texto, tipo) {

    mensaje.textContent = texto;

    mensaje.className = "mensaje " + tipo;

}


// ======================================
// SELECCIONAR IMPORTE
// ======================================

botones.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const cantidad = Number(this.dataset.monto);

        // COPIAR IMPORTE AL CAMPO
        campoImporte.value = cantidad;

        mostrarMensaje(
            "Importe seleccionado: " + dinero(cantidad),
            ""
        );

    });

});


// ======================================
// RETIRAR DINERO
// ======================================

botonRetirar.addEventListener("click", function() {

    const valor = campoImporte.value.trim();

    const importe = Number(valor);

    // VALIDAR CAMPO VACIO

    if (valor === "") {

        mostrarMensaje(
            "Seleccione o escriba un importe.",
            "error"
        );

        return;
    }


    // VALIDAR NUMERO ENTERO POSITIVO

    if (!Number.isSafeInteger(importe) || importe <= 0) {

        mostrarMensaje(
            "Ingrese un numero entero positivo.",
            "error"
        );

        return;
    }


    // VALIDAR RETIRO MINIMO Y MAXIMO

    if (importe < retiroMinimo || importe > retiroMaximo) {

        mostrarMensaje(
            "El importe debe estar entre " +
            dinero(retiroMinimo) + " y " +
            dinero(retiroMaximo),
            "error"
        );

        return;
    }


    // VALIDAR SALDO DISPONIBLE

    if (importe + comision > saldo) {

        mostrarMensaje(
            "Saldo insuficiente para realizar el retiro.",
            "error"
        );

        return;
    }


    // ==================================
    // RETIRO EXITOSO
    // ==================================

    saldo = saldo - importe - comision;

    actualizarSaldo();

    mostrarMensaje(
        "¡RETIRO EXITOSO! Retiraste " +
        dinero(importe) +
        ". Nuevo saldo: " +
        dinero(saldo),
        "exito"
    );

    // LIMPIAR CAMPO

    campoImporte.value = "";

});


// ======================================
// INICIAR CAJERO
// ======================================

actualizarSaldo();