import { Conta } from "./Conta";
export declare class ContaCorrente extends Conta {
    private _limite;
    constructor(numero: number, agencia: number, tipo: number, titular: string, saldo: number, limite: number);
    get limite(): number;
    set limite(limite: number);
    sacar(valor: number): boolean;
    visualizar(): void;
}
//# sourceMappingURL=ContaCorrente.d.ts.map