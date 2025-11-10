"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = main;
exports.sobre = sobre;
const readlinesync = require("readline-sync");
const Colors_1 = require("./src/util/Colors");
const ContaCorrente_1 = require("./src/model/ContaCorrente");
const ContaPoupanca_1 = require("./src/model/ContaPoupanca");
function main() {
    let opcao;
    ///const conta: Conta = void //new Conta(1, 123, 1, "Adriana", 10000);
    ///conta.visualizar();
    ///conta.sacar(10500);
    ///conta.visualizar();
    ///conta.depositar(5000);
    ///conta.visualizar();
    const contacorrente = new ContaCorrente_1.ContaCorrente(2, 123, 1, "Mariana", 15000, 1000);
    contacorrente.visualizar();
    contacorrente.sacar(2000);
    contacorrente.visualizar();
    contacorrente.depositar(1000);
    contacorrente.visualizar();
    const contapoupanca = new ContaPoupanca_1.ContaPoupanca(3, 123, 2, "Victor", 1000, 10);
    contapoupanca.visualizar();
    contapoupanca.sacar(200);
    contapoupanca.visualizar();
    contapoupanca.depositar(1000);
    contapoupanca.visualizar();
    ///const conta1: Conta = new Conta(1, 123, 1, "Adriana", 10000);
    ///conta1.visualizar();
    ///conta1.sacar(10500)
    ///conta1.visualizar();
    ///conta1.depositar(5000);
    ///conta1.visualizar();
    ///const conta2: Conta = new Conta(2, 123, 1, "Natasha", 6800);
    ///conta2.visualizar();
    ///conta2.depositar(2000);
    ///conta2.visualizar();
    ///conta2.sacar(800);
    ///conta2.visualizar();
    // teste extra para deposito
    //console.log("\nDepositando R$1000 na Conta 2");
    //conta2.depositar(1000);
    //conta2.visualizar();
    //console.log("Depositando R$500 na Conta 1");
    //conta1.depositar(500);
    //conta2.visualizar();
    while (true) {
        console.log(Colors_1.colors.bg.black, Colors_1.colors.fg.yellow);
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                BANCO DO BRAZIL COM Z                ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar Conta                          ");
        console.log("            2 - Listar todas as Contas               ");
        console.log("            3 - Buscar Conta por Numero              ");
        console.log("            4 - Atualizar Dados da Conta             ");
        console.log("            5 - Apagar Conta                         ");
        console.log("            6 - Sacar                                ");
        console.log("            7 - Depositar                            ");
        console.log("            8 - Transferir valores entre Contas      ");
        console.log("            9 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log(Colors_1.colors.reset);
        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");
        if (opcao == 9) {
            console.log(Colors_1.colors.fg.greenstrong, "\nBanco do Brazil com Z - O seu Futuro começa aqui!");
            sobre();
            console.log(Colors_1.colors.reset, "");
            process.exit(0);
        }
        switch (opcao) {
            case 1:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nCriar Conta\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            case 2:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nListar todas as Contas\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            case 3:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nConsultar dados da Conta - por número\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            case 4:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nAtualizar dados da Conta\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            case 5:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nApagar uma Conta\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            case 6:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nSaque\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            case 7:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nDepósito\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            case 8:
                console.log(Colors_1.colors.fg.whitestrong, "\n\nTransferência entre Contas\n\n", Colors_1.colors.reset);
                keyPress();
                break;
            default:
                console.log(Colors_1.colors.fg.whitestrong, "\nOpção Inválida!\n", Colors_1.colors.reset);
                keyPress();
                break;
        }
    }
}
// Dados do desenvolvedor
function sobre() {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: O Terror das Novinha (Ana Laura Nunes da Silva)");
    console.log("Generation Brasil - anas4@generation.org");
    console.log("https://github.com/auranode/conta_bancaria");
    console.log("*****************************************************");
}
function keyPress() {
    console.log(Colors_1.colors.reset, "");
    console.log("\nPressione enter pra continuar...");
    readlinesync.prompt();
}
main();
//# sourceMappingURL=Menu.js.map