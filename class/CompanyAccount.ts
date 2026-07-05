import { DioAccount } from './DioAccount.js';


export class CompanyAccount extends DioAccount {

    constructor(name: string, accountNumber: number){
        super(name, accountNumber);
    }

    getLoan = (valor: number) => { 
        
        if(!this.validateStatus()){
            throw new Error('Conta inválida');
        }

        if(valor <= 0){
            throw new Error('O valor do empréstimo precisa ser maior do que zero');
        }

        const saldoAtual = this.getBalance();
        this.setBalance(saldoAtual + valor);

        console.log(`Você pegou um empréstimo de ${valor} concedido com sucesso`);
    }

}