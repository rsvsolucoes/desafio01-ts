# Relatório de modificações

Este relatório resume as implementações realizadas nos desafios do projeto Dio Bank.

## Alterações por arquivo

### `class/DioAccount.ts`

- Implementados `deposit(value)` e `withdraw(value)`.
- As operações validam se a conta está ativa e se o valor é finito e maior que zero.
- Saques também verificam se há saldo suficiente.
- O saldo passou a ser privado; métodos protegidos permitem que as subclasses o atualizem sem acessar o atributo diretamente.
- `name` e `accountNumber` são privados e somente leitura. O método `setName` foi removido.
- As alterações de saldo exibem o saldo anterior, o valor da operação e o saldo final.

### `class/CompanyAccount.ts`

- `getLoan(value)` valida a conta e o valor, acrescenta o empréstimo ao saldo e exibe os dados da alteração.

### `class/PeopleAccount.ts`

- O atributo `doc_id` passou a ser privado.

### `class/BonusAccount.ts`

- Criada a classe `BonusAccount`, que estende `DioAccount` sem acrescentar atributos.
- Seu depósito credita o valor informado mais 10 e registra o valor informado e o total creditado.

### `app.ts`

- Criadas instâncias de `PeopleAccount`, `CompanyAccount` e `BonusAccount`.
- Adicionadas chamadas para demonstrar consulta de nome, depósitos, saques, empréstimo empresarial e consulta de saldo.

## Verificação

- `npm run dev` executou com sucesso após as alterações.
- Os exemplos confirmaram, entre outros resultados, depósito bônus de 100 com crédito de 110 e saldo final de 70 após saque de 40.
- A verificação `tsc --noEmit` foi tentada, mas o TypeScript instalado apresentou erros de sintaxe ao ler `node_modules/@types/node/ffi.d.ts`.
