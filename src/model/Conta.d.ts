export declare abstract class Conta {
    private _numero;
    private _agencia;
    private _tipo;
    private _titular;
    private _saldo;
    constructor(numero: number, agencia: number, tipo: number, titular: string, saldo: number);
    get numero(): number;
    set numero(numero: number);
    get agencia(): number;
    set agencia(agencia: number);
    get tipo(): number;
    set tipo(tipo: number);
    get titular(): string;
    set titular(titular: string);
    get saldo(): number;
    set saldo(saldo: number);
    sacar(valor: number): boolean;
    depositar(valor: number): void;
    visualizar(): void;
}
//# sourceMappingURL=Conta.d.ts.map