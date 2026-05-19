export interface I_vEmpleado {
    get cedula(): string;
    get sueldoActual(): number;
    get tipoEmpleado(): "O" | "A";
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
    mostrar(): void;
    ocultar(): void;
}