import { Account } from "../types"
import isValidMoney from "./isValidMoney"
import isValidIdentifier from "./isValidIdentifier"

export default function isValidAccount(maybeAccount: unknown): maybeAccount is Account {
    if (maybeAccount === null || typeof maybeAccount !== "object") {
        return false
    }

    const { id, balance } = maybeAccount as { id?: unknown; balance?: unknown }

    if (!isValidMoney(balance)) {
        return false
    }

    return isValidIdentifier(id)
}
