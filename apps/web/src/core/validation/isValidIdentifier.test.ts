import isValidIdentifier from "./isValidIdentifier"

describe("isValidIdentifier", () => {
    it("accepts a 16-digit numeric string", () => {
        expect(isValidIdentifier("0000000000000000")).toBe(true)
        expect(isValidIdentifier("1234567890123456")).toBe(true)
    })

    it("rejects strings that are not exactly 16 digits", () => {
        expect(isValidIdentifier("123456789012345")).toBe(false)
        expect(isValidIdentifier("12345678901234567")).toBe(false)
        expect(isValidIdentifier("")).toBe(false)
    })

    it("rejects strings containing non-numeric characters", () => {
        expect(isValidIdentifier("12345678901234a6")).toBe(false)
        expect(isValidIdentifier("1234-5678-9012-3456")).toBe(false)
        expect(isValidIdentifier("123456789012345 ")).toBe(false)
    })

    it("rejects non-string values", () => {
        expect(isValidIdentifier(null)).toBe(false)
        expect(isValidIdentifier(undefined)).toBe(false)
        expect(isValidIdentifier(1234567890123456)).toBe(false)
        expect(isValidIdentifier({})).toBe(false)
    })
})
