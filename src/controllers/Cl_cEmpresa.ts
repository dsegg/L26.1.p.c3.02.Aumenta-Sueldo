import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import { I_vEmpresa } from "../interface/I_vEmpresa.js";
import Cl_cEmpleado from "./Cl_cEmpleado.js";
import Cl_mEmpleado from "../models/Cl_mEmpleado.js";

export default class Cl_cEmpresa {
    private mEmpresa: Cl_mEmpresa;
    private vEmpresa: I_vEmpresa;
    private cEmpleado: Cl_cEmpleado;

    constructor(vEmpresa: I_vEmpresa, cEmpleado: Cl_cEmpleado) {
        this.vEmpresa = vEmpresa;
        this.cEmpleado = cEmpleado;

        this.mEmpresa = new Cl_mEmpresa();   
        this.cargarDatosIniciales();
        this.actualizarVista();

        this.vEmpresa.onNuevoEmpleado(() => this.procesar1Empleado());
    }

    private cargarDatosIniciales(): void {
        const datosPrueba = [
            { cedula: "555", sueldoActual: 200, tipoEmpleado: "A" as const}, 
            { cedula: "888", sueldoActual: 500, tipoEmpleado: "O" as const}, 
            { cedula: "777", sueldoActual: 400, tipoEmpleado: "A" as const}, 
            { cedula: "666", sueldoActual: 600, tipoEmpleado: "O" as const},
            { cedula: "444", sueldoActual: 800, tipoEmpleado: "O" as const} 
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

    private actualizarVista(): void {
        this.vEmpresa.reportarEmpresa({
            empleados: this.mEmpresa.empleados,
            cantRegistrados: this.mEmpresa.cantRegistros(),
            cedUltimoEmpleado: this.mEmpresa.cedUltimoEmpleado(),
            mayorAumento: this.mEmpresa.mayorAumento()
        });
    }

    private procesar1Empleado(): void {
        this.cEmpleado.solicitarEmpleado((empleado) => {
            if (empleado !== null) {
                this.mEmpresa.agregarEmpleado(empleado);
                this.actualizarVista();
            }
        });
    }
}