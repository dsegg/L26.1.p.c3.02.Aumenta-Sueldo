import { I_vEmpleado } from "../interface/I_vEmpleado";

export default class Cl_vEmpleado implements I_vEmpleado {
    inCedula: HTMLInputElement;
    inSueldoActual: HTMLInputElement;
    inTipoEmpleado: HTMLSelectElement;
    btCancelar: HTMLButtonElement;
    btAceptar: HTMLButtonElement;
    vista: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("empleado");
        this.inCedula = document.getElementById("empleado_inCedula") as HTMLInputElement;
        this.inSueldoActual = document.getElementById("empleado_inSueldoActual") as HTMLInputElement;
        this.inTipoEmpleado = document.getElementById("empleado_inTipoEmpleado") as HTMLSelectElement;
        this.btCancelar = document.getElementById("empleado_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("empleado_btAceptar") as HTMLButtonElement;
    }

    get cedula(): string {
        return this.inCedula.value.trim();
    }

    get sueldoActual(): number {
        return parseFloat(this.inSueldoActual.value) || 0;
    }

    get tipoEmpleado(): "O" | "A" {
        return this.inTipoEmpleado.value.trim() === "1" ? "O" : "A";
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }

    mostrar(): void {
        if (this.vista !== null) this.vista.hidden = false;
    }

    ocultar(): void {
        if (this.vista !== null) this.vista.hidden = true;
    }
}
