export default class Cl_mEmpresa {
    empleados = [];
    constructor() { }
    agregarEmpleado(empleado) {
        this.empleados.push(empleado);
    }
    montoTotalAumento() {
        let acAumento = 0;
        for (let i = 0; i < this.empleados.length; i++) {
            acAumento += this.empleados[i].montoAumento();
        }
        return acAumento;
    }
    porcObreros() {
        if (this.empleados.length === 0)
            return 0;
        let cnObreros = 0;
        for (let i = 0; i < this.empleados.length; i++) {
            if (this.empleados[i].tipoEmpleado === "O") {
                cnObreros++;
            }
        }
        return (cnObreros / this.empleados.length) * 100;
    }
    cantRegistros() {
        return this.empleados.length;
    }
    cedUltimoEmpleado() {
        if (this.empleados.length === 0)
            return "No hay registro";
        return this.empleados[this.empleados.length - 1].cedula;
    }
    mayorAumento() {
        if (this.empleados.length === 0)
            return [];
        let mayorAumento = this.empleados[0].montoAumento();
        for (let i = 1; i < this.empleados.length; i++) {
            if (this.empleados[i].montoAumento() > mayorAumento) {
                mayorAumento = this.empleados[i].montoAumento();
            }
        }
        let filtrados = [];
        for (let i = 0; i < this.empleados.length; i++) {
            if (this.empleados[i].montoAumento() === mayorAumento) {
                filtrados.push(this.empleados[i]);
            }
        }
        return filtrados;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map