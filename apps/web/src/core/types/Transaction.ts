import { Account, Money } from "."

export interface Transaction {
    from: Account['id']
    to: Account['id']
    amount: Money
}