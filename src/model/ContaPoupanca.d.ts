import { Conta } from "./Conta";
export declare class ContaPoupanca extends Conta {
    private _aniversario;
    constructor(numero: number, agencia: number, tipo: number, titular: string, saldo: number, aniversario: number);
    get aniversario(): number;
    set aniversario(aniversario: number);
    visualizar(): void;
}
//# sourceMappingURL=ContaPoupanca.d.ts.map