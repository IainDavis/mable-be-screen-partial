import isValidAccount from "./isValidAccount"

describe("isValidAccount", () => {
    it("accepts a valid account", () => {
        expect(isValidAccount({ id: "1234567890123456", balance: { currency: "USD", amount: 10 } })).toBe(true)
    })

    it("rejects nulls and non-object values", () => {
        expect(isValidAccount(null)).toBe(false)
        expect(isValidAccount(undefined)).toBe(false)
        expect(isValidAccount("account")).toBe(false)
        expect(isValidAccount(123)).toBe(false)
    })

    it("rejects invalid ids", () => {
        expect(isValidAccount({ id: "123", balance: { currency: "USD", amount: 10 } })).toBe(false)
        expect(isValidAccount({ id: "12345678901234a6", balance: { currency: "USD", amount: 10 } })).toBe(false)
        expect(isValidAccount({ balance: { currency: "USD", amount: 10 } })).toBe(false)
    })

    it("rejects invalid balances", () => {
        expect(isValidAccount({ id: "1234567890123456", balance: null })).toBe(false)
        expect(isValidAccount({ id: "1234567890123456", balance: { currency: "USD", amount: NaN } })).toBe(false)
        expect(isValidAccount({ id: "1234567890123456", balance: { currency: 123, amount: 10 } })).toBe(false)
        expect(isValidAccount({ id: "1234567890123456" })).toBe(false)
    })
})
