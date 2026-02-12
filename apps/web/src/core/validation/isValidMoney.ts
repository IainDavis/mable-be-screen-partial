import { Money } from "../types"

export default function isValidMoney(maybeMoney: unknown): maybeMoney is Money {
    if (maybeMoney === null || typeof maybeMoney !== "object") {
        return false
    }

    const { currency, amount } = maybeMoney as { currency?: unknown; amount?: unknown }

    return typeof currency === "string" && typeof amount === "number" && Number.isFinite(amount)
}
