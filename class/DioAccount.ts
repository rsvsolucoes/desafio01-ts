export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  deposit(value: number): void {
    this.validateBalanceOperation(value, 'depósito')
    this.addToBalance(value, 'Depósito')
  }

  withdraw = (value: number): void => {
    this.validateBalanceOperation(value, 'saque')

    if (value > this.balance) {
      throw new Error('Saldo insuficiente')
    }

    this.subtractFromBalance(value, 'Saque')
  }

  getBalance = (): void => {
    console.log(this.balance)
  }

  protected addToBalance = (value: number, operation: string): void => {
    this.updateBalance(value, operation)
  }

  protected subtractFromBalance = (value: number, operation: string): void => {
    this.updateBalance(-value, operation)
  }

  protected validateBalanceOperation = (value: number, operation: string): void => {
    this.validateStatus()

    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(`O valor do ${operation} deve ser maior que zero`)
    }
  }

  private updateBalance = (change: number, operation: string): void => {
    const previousBalance = this.balance
    this.balance += change
    console.log(
      `${operation} | Saldo anterior: ${previousBalance} | Valor da operação: ${Math.abs(change)} | Saldo após a operação: ${this.balance}`
    )
  }

  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
