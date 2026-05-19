export default class Cl_vEmpleado {
    inCedula;
    inSueldoActual;
    inTipoEmpleado;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("empleado");
        this.inCedula = document.getElementById("empleado_inCedula");
        this.inSueldoActual = document.getElementById("empleado_inSueldoActual");
        this.inTipoEmpleado = document.getElementById("empleado_inTipoEmpleado");
        this.btCancelar = document.getElementById("empleado_btCancelar");
        this.btAceptar = document.getElementById("empleado_btAceptar");
    }
    get cedula() {
        return this.inCedula.value.trim();
    }
    get sueldoActual() {
        return parseFloat(this.inSueldoActual.value) || 0;
    }
    get tipoEmpleado() {
        return this.inTipoEmpleado.value.trim() === "1" ? "O" : "A";
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista !== null)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista !== null)
            this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vEmpleado.js.map