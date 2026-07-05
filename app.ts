import { PeopleAccount } from './class/PeopleAccount.js';
import { CompanyAccount } from './class/CompanyAccount.js';
import { SpecialAccount } from './class/SpecialAccount.js'; // Importe a nova conta

console.log('--- TESTANDO PEOPLE ACCOUNT ---');
const peopleAccount: PeopleAccount = new PeopleAccount('Nath', 10, 1);
console.log(`Conta de: ${peopleAccount.getName()}`);
peopleAccount.deposit(100);
peopleAccount.withdraw(50);
console.log(`Saldo atual: ${peopleAccount.getBalance()}`);

console.log('\n--- TESTANDO COMPANY ACCOUNT ---');
const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20);
console.log(`Conta de: ${companyAccount.getName()}`);
companyAccount.deposit(500);
companyAccount.getLoan(1000);
console.log(`Saldo atual: ${companyAccount.getBalance()}`);

console.log('\n--- TESTANDO SPECIAL ACCOUNT ---');
const specialAccount: SpecialAccount = new SpecialAccount('Dev Pro', 30);
console.log(`Conta de: ${specialAccount.getName()}`);
specialAccount.deposit(100); 
console.log(`Saldo atual: ${specialAccount.getBalance()}`);