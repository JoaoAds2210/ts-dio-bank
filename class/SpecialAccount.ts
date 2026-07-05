import { DioAccount } from './DioAccount.js';

export class SpecialAccount extends DioAccount {

    constructor(name: string, accountNumber: number){
        super(name, accountNumber);
    }

    deposit = (valor: number): void => {
   
        if (!this.validateStatus()) {
            throw new Error('Conta inválida ou inativa.');
        }

        if (valor <= 0) {
            throw new Error('O valor do depósito deve ser maior que zero.');
        }

        const valorComBonus = valor + 10;
        const saldoAtual = this.getBalance();
        
        this.setBalance(saldoAtual + valorComBonus);
        
        console.log(`Depósito especial de R$${valor} realizado! Bônus de R$10 aplicado. Valor total creditado: R$${valorComBonus}.`);
    }
}