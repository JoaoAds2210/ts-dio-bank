export abstract class DioAccount {
    private readonly name: string //Atributos privados signific aque nada fora da classe consegue acessa-lo. Por isso fora dela usamos o get e set, porque isso vai chamar a função e a função acessaria
    private readonly accountNumber: number //esta indicando que esse atributo pode ser apenas lido, nao podendo usar sets
    private balance: number = 0
    private status: boolean = true;

    constructor(name: string, accountNumber: number){
        this.name = name;
        this.accountNumber = accountNumber;
    }

    getBalance = (): number => {
        return this.balance;
    }

    setBalance = (balance:number): void => {
        this.balance = balance;
    }

    getName = (): string => {
        return this.name;
    }

    getAccountNumber = (): number => {
        return this.accountNumber;
    }

    getStatus = (): boolean => {
        return this.status;
    }


    setStatus = (status: boolean): boolean => {
        this.status = status;
        return this.status;
    }
    
    deposit = (valor: number): void => {

        if (!this.validateStatus()) {
            throw new Error('Conta inválida ou inativa.');
        }

        if (valor <= 0) {
            throw new Error('O valor do depósito deve ser maior que zero.');
        }

        this.balance += valor;
        console.log(`Depósito de R$${valor} realizado com sucesso.`);
    }

    withdraw = (valor: number): void => {
    
        if (!this.validateStatus()) {
            throw new Error('Conta inválida ou inativa.');
        }

        if (valor <= 0) {
            throw new Error('O valor do saque deve ser maior que zero.');
        }

        if (this.balance < valor) {
            throw new Error('Saldo insuficiente para realizar o saque.');
        }

        this.balance -= valor;
        console.log(`Saque de R$${valor} realizado com sucesso.`);
    }

    protected validateStatus = (): boolean => {
        if(this.status){
            return this.status;
        }

        throw new Error('Conta inválida');
    }
}