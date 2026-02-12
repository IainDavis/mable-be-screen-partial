import isValidMoney from "./isValidMoney"

describe("isValidMoney", () => {
    it("accepts a valid money object", () => {
        expect(isValidMoney({ currency: "USD", amount: 0 })).toBe(true)
        expect(isValidMoney({ currency: "EUR", amount: 123.45 })).toBe(true)
    })

    it("rejects nulls and non-object values", () => {
        expect(isValidMoney(null)).toBe(false)
        expect(isValidMoney(undefined)).toBe(false)
        expect(isValidMoney("USD")).toBe(false)
        expect(isValidMoney(123)).toBe(false)
        expect(isValidMoney(true)).toBe(false)
    })

    it("rejects missing or invalid currency values", () => {
        expect(isValidMoney({ amount: 10 })).toBe(false)
        expect(isValidMoney({ currency: 123, amount: 10 })).toBe(false)
        expect(isValidMoney({ currency: "", amount: 10 })).toBe(true)
    })

    it("rejects missing or non-finite amounts", () => {
        expect(isValidMoney({ currency: "USD" })).toBe(false)
        expect(isValidMoney({ currency: "USD", amount: NaN })).toBe(false)
        expect(isValidMoney({ currency: "USD", amount: Infinity })).toBe(false)
        expect(isValidMoney({ currency: "USD", amount: -Infinity })).toBe(false)
    })
})
