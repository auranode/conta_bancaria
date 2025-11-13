import { Conta } from "../model/Conta";
import { colors } from '../util/Colors';
import { ContaRepository } from "../repository/ContaRepository";

export class ContaController implements ContaRepository {

    private listaContas: Array<Conta> = new Array<Conta>();
    private numero: number = 0;

    buscaNumero(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);

        if (buscaConta != null) {
            buscaConta.visualizar();
        } else {
            console.log(colors.fg.red,
                "\nConta número: " + numero + " não foi encontrada!",
                colors.reset
            );
        }
    }

    listar(): void {
        if (this.listaContas.length === 0) {
            console.log("\nNenhuma conta cadastrada!");
        } else {
            for (let conta of this.listaContas) {
                conta.visualizar();
            }
        }
    }

    cadastrar(conta: Conta): void {
        this.listaContas.push(conta);
        console.log(colors.fg.green,
            "\nConta número: " + conta.numero + " foi criada com sucesso!",
            colors.reset
        );
    }

    salvar(conta: Conta): void {
        this.numero++;
        conta.numero = this.numero;
        this.listaContas.push(conta);
        console.log(colors.fg.green,
            `\nConta número ${this.numero} cadastrada com sucesso!`,
            colors.reset
        );
    }

    public gerarNumero(): number {
        return ++this.numero;
    }

    public sacar(numero: number, valor: number): void {
        let conta = this.buscarNoArray(numero);

        if (conta != null) {
            if (conta.sacar(valor) == true)
                console.log(colors.fg.green, "\nO saque na conta número: " + numero +
                    " foi efetuado com sucesso!", colors.reset);
        } else {
            console.log(colors.fg.red, "\nA conta número: " + numero +
                " não foi encontrada!", colors.reset);
        }
    }

    public depositar(numero: number, valor: number): void {
        let conta = this.buscarNoArray(numero);

        if (conta != null) {
            conta.depositar(valor);
            console.log(colors.fg.green, "\nO Depósito na Conta número: " + numero +
                " foi efetuado com sucesso!", colors.reset);
        } else {
            console.log(colors.fg.red, "\nA conta número: " + numero +
                " não foi encontrada!", colors.reset);
        }
    }

    public transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {
        let contaOrigem = this.buscarNoArray(numeroOrigem);
        let contaDestino = this.buscarNoArray(numeroDestino);

        if (contaOrigem != null && contaDestino != null) {
            if(contaOrigem.sacar(valor) == true){
                contaDestino.depositar(valor);
                console.log(colors.fg.green, "\nA Tranferência da Conta número: " + numeroOrigem +
                " para a conta número: " + numeroDestino + " foi efetuada com sucesso!", colors.reset);      
            }

        }else 
        console.log(colors.fg.red, "\n A conta número: " + numeroOrigem +
                   " e/ou a conta número: " + numeroDestino + " não foram encontradas!",
                   colors.reset);
        }
    

    atualizar(conta: Conta): void {
        let buscaConta = this.buscarNoArray(conta.numero);

        if (buscaConta != null) {
            this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;
            console.log(colors.fg.green,
                "\nA Conta número: " + conta.numero + " foi atualizada com sucesso!",
                colors.reset
            );
        } else {
            console.log(colors.fg.red,
                "\nA Conta número: " + conta.numero + " não foi encontrada!",
                colors.reset
            );
        }
    }

    remover(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);

        if (buscaConta != null) {
            this.listaContas.splice(this.listaContas.indexOf(buscaConta), 1);
            console.log(colors.fg.green, "\nA conta número: " + numero +
                " foi apagada com sucesso!", colors.reset);
        } else {
            console.log(colors.fg.red, "\nA conta número: " + numero +
                " não foi encontrada!", colors.reset);
        }
    }

    // Método auxiliar
    public buscarNoArray(numero: number): Conta | null {
        for (let conta of this.listaContas) {
            if (conta.numero === numero)
                return conta;
        }
        return null;
    }
}
