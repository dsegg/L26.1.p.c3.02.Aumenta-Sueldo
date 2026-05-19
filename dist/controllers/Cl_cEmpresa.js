import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_mEmpleado from "../models/Cl_mEmpleado.js";
export default class Cl_cEmpresa {
    mEmpresa;
    vEmpresa;
    cEmpleado;
    constructor(vEmpresa, cEmpleado) {
        this.vEmpresa = vEmpresa;
        this.cEmpleado = cEmpleado;
        this.mEmpresa = new Cl_mEmpresa();
        this.cargarDatosIniciales();
        this.actualizarVista();
        this.vEmpresa.onNuevoEmpleado(() => this.procesar1Empleado());
    }
    cargarDatosIniciales() {
        const datosPrueba = [
            { cedula: "555", sueldoActual: 200, tipoEmpleado: "A" },
            { cedula: "888", sueldoActual: 500, tipoEmpleado: "O" },
            { cedula: "777", sueldoActual: 400, tipoEmpleado: "A" },
            { cedula: "666", sueldoActual: 600, tipoEmpleado: "O" },
            { cedula: "444", sueldoActual: 800, tipoEmpleado: "O" }
        ];
        for (let i = 0; i < datosPrueba.length; i++) {
            const nuevo = new Cl_mEmpleado({
                cedula: datosPrueba[i].cedula,
                sueldoActual: datosPrueba[i].sueldoActual,
                tipoEmpleado: datosPrueba[i].tipoEmpleado
            });
            this.mEmpresa.agregarEmpleado(nuevo);
        }
    }
    actualizarVista() {
        this.vEmpresa.reportarEmpresa({
            empleados: this.mEmpresa.empleados,
            cantRegistrados: this.mEmpresa.cantRegistros(),
            cedUltimoEmpleado: this.mEmpresa.cedUltimoEmpleado(),
            mayorAumento: this.mEmpresa.mayorAumento()
        });
    }
    procesar1Empleado() {
        this.cEmpleado.solicitarEmpleado((empleado) => {
            if (empleado !== null) {
                this.mEmpresa.agregarEmpleado(empleado);
                this.actualizarVista();
            }
        });
    }
}
//# sourceMappingURL=Cl_cEmpresa.js.map