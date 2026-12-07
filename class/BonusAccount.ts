import { DioAccount } from "./DioAccount"

export class BonusAccount extends DioAccount {
  override deposit(value: number): void {
    this.validateBalanceOperation(value, 'depósito')
    this.addToBalance(value + 10, `Depósito com bônus (informado: ${value})`)
  }
}
