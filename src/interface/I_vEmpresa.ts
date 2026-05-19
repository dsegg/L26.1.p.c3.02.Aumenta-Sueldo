import Cl_mEmpleado from "../models/Cl_mEmpleado";

export interface I_vEmpresa {
    onNuevoEmpleado(callback: () => void): void;
    reportarEmpresa(datos: {
        empleados: Cl_mEmpleado[];
        cantRegistrados: number;
        cedUltimoEmpleado: string;
        mayorAumento: Cl_mEmpleado[];
    }): void;
    mostrar(): void;
    ocultar(): void;
}
