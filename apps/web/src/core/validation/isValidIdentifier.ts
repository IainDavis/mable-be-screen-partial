import { Identifier } from "../types"

const IDENTIFIER_REGEX = /^\d{16}$/

export default function isValidIdentifier(maybeIdentifier: unknown): maybeIdentifier is Identifier {
    return typeof maybeIdentifier === "string" && IDENTIFIER_REGEX.test(maybeIdentifier)
}
