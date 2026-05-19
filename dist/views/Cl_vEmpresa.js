const html = String.raw;
export default class Cl_vEmpresa {
    lblCantRegistrados;
    lblCedUltimoEmpleado;
    lblMayorAumento;
    lblMetodosUsados;
    btNuevoEmpleado;
    tbEmpleados;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEmpleado = document.getElementById("body_btNuevoEmpleado");
        this.lblCantRegistrados = document.getElementById("body_lblCantRegistrados");
        this.lblCedUltimoEmpleado = document.getElementById("body_lblCedUltimoEmpleado");
        this.lblMetodosUsados = document.getElementById("body_lblMetodosUsados");
        this.lblMayorAumento = document.getElementById("body_lblMayorAumento");
        this.tbEmpleados = document.getElementById("body_empleados");
    }
    onNuevoEmpleado(callback) {
        this.btNuevoEmpleado.onclick = callback;
    }
    reportarEmpresa({ empleados, cantRegistrados, cedUltimoEmpleado, mayorAumento }) {
        this.tbEmpleados.innerHTML = "";
        empleados.forEach((empleado) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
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
    mostrar() {
        if (this.vista !== null)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista !== null)
            this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map