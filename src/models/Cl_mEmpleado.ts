export default class Cl_mEmpleado {
    private _cedula: string = "";
    private _sueldoActual: number = 0;
    private _tipoEmpleado: "O" | "A" = "O";

    constructor({ cedula, sueldoActual, tipoEmpleado }: { cedula: string; sueldoActual: number; tipoEmpleado: "O" | "A" }) {
        this.cedula = cedula;
        this.sueldoActual = sueldoActual;
        this.tipoEmpleado = tipoEmpleado;
    }

    set cedula(c: string) {
        this._cedula = c;
    }

    get cedula(): string {
        return this._cedula;
    }

    set sueldoActual(s: number) {
        this._sueldoActual = s;
    }

    get sueldoActual(): number {
        return this._sueldoActual;
    }

    set tipoEmpleado(t: "O" | "A") {
        this._tipoEmpleado = t;
    }

    get tipoEmpleado(): "O" | "A" {
        return this._tipoEmpleado;
    }

    montoAumento(): number {
        if (this.tipoEmpleado === "O") {
            return this.sueldoActual * 0.20;
        } else {
            return this.sueldoActual * 0.10;
        }
    }

    nuevoSueldo(): number {
        return this.sueldoActual + this.montoAumento();
    }
}