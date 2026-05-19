export default class Cl_mEmpleado {
    _cedula = "";
    _sueldoActual = 0;
    _tipoEmpleado = "O";
    constructor({ cedula, sueldoActual, tipoEmpleado }) {
        this.cedula = cedula;
        this.sueldoActual = sueldoActual;
        this.tipoEmpleado = tipoEmpleado;
    }
    set cedula(c) {
        this._cedula = c;
    }
    get cedula() {
        return this._cedula;
    }
    set sueldoActual(s) {
        this._sueldoActual = s;
    }
    get sueldoActual() {
        return this._sueldoActual;
    }
    set tipoEmpleado(t) {
        this._tipoEmpleado = t;
    }
    get tipoEmpleado() {
        return this._tipoEmpleado;
    }
    montoAumento() {
        if (this.tipoEmpleado === "O") {
            return this.sueldoActual * 0.20;
        }
        else {
            return this.sueldoActual * 0.10;
        }
    }
    nuevoSueldo() {
        return this.sueldoActual + this.montoAumento();
    }
}
//# sourceMappingURL=Cl_mEmpleado.js.map