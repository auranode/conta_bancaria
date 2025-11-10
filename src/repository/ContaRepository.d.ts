import { Conta } from "../model/Conta";
export interface ContaRepository {
    listar(): void;
    buscaNumero(numero: number): void;
    salvar(conta: Conta): void;
    remover(numero: number): void;
}
//# sourceMappingURL=ContaRepository.d.ts.map