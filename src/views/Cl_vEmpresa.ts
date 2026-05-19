import { I_vEmpresa } from "../interface/I_vEmpresa.js";
import Cl_mEmpleado from "../models/Cl_mEmpleado.js";

const html = String.raw;

export default class Cl_vEmpresa implements I_vEmpresa {
    lblCantRegistrados: HTMLLabelElement;
    lblCedUltimoEmpleado: HTMLLabelElement;
    lblMayorAumento: HTMLLabelElement;
    lblMetodosUsados: HTMLLabelElement;
    btNuevoEmpleado: HTMLButtonElement;
    tbEmpleados: HTMLTableElement;
    vista: HTMLElement | null;

    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado") as HTMLButtonElement;
        this.lblCantRegistrados = document.getElementById("body_lblCantRegistrados") as HTMLLabelElement;
        this.lblCedUltimoEmpleado = document.getElementById("body_lblCedUltimoEmpleado") as HTMLLabelElement;
        this.lblMetodosUsados = document.getElementById("body_lblMetodosUsados") as HTMLLabelElement;
        this.lblMayorAumento = document.getElementById("body_lblMayorAumento") as HTMLLabelElement;
        this.tbEmpleados = document.getElementById("body_empleados") as HTMLTableElement;
    }

    onNuevoEmpleado(callback: () => void): void {
        this.btNuevoEmpleado.onclick = callback;
    }

    reportarEmpresa({
        empleados,
        cantRegistrados,
        cedUltimoEmpleado,
        mayorAumento
    }: {
        empleados: Cl_mEmpleado[];
        cantRegistrados: number;
        cedUltimoEmpleado: string;
        mayorAumento: Cl_mEmpleado[];
    }): void {
        this.tbEmpleados.innerHTML = "";

        empleados.forEach((empleado) => {
            const tr  = document.createElement("tr");

            tr.innerHTML = html`
            <td>${empleado.cedula}</td>
            <td>${empleado.tipoEmpleado === "O" ? "Obrero" : "Administrativo"}</td>
            <td>${empleado.sueldoActual}</td>
            <td>${empleado.montoAumento()}</td>
            <td>${empleado.nuevoSueldo()}</td>
            `;
            this.tbEmpleados.appendChild(tr);
        });

        this.lblCantRegistrados.innerHTML = `Cantidad de Empleados registrados: ${cantRegistrados}`;
        this.lblCedUltimoEmpleado.innerHTML = `Cédula del último Empleado registrado: ${cedUltimoEmpleado}`;

        let cadenaMaximos = "";
         for (let i = 0; i < mayorAumento.length; i++) {
            cadenaMaximos += `${mayorAumento[i].cedula} ($${mayorAumento[i].montoAumento()})`;
        }
        this.lblMayorAumento.innerHTML = `Empleado(s) con mayor aumento: ${cadenaMaximos}`;
        this.lblMetodosUsados.innerHTML = `<strong>Métodos de Array utilizados:</strong> push(), forEach(), length y for.`;
     }

    mostrar(): void {
        if (this.vista !== null) this.vista.hidden = false;
    }

    ocultar(): void {
        if (this.vista !== null) this.vista.hidden = true;
    }
}