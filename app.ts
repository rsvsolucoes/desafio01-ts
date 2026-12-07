import { CompanyAccount } from './class/CompanyAccount'
import { BonusAccount } from './class/BonusAccount'
import { PeopleAccount } from './class/PeopleAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log(peopleAccount.getName())
peopleAccount.deposit(100)
peopleAccount.withdraw(30)
peopleAccount.getBalance()

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
console.log(companyAccount.getName())
companyAccount.deposit(200)
companyAccount.withdraw(50)
companyAccount.getLoan(500)
companyAccount.getBalance()

const bonusAccount: BonusAccount = new BonusAccount('DIO Bonus', 30)
console.log(bonusAccount.getName())
bonusAccount.deposit(100)
bonusAccount.withdraw(40)
bonusAccount.getBalance()