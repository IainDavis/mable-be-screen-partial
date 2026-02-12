import { Money } from "./Money";

export type Identifier = string & { brand: "identifier"};

export interface Account {
    id: Identifier,
    balance: Money
}

