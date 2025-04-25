import { Currency } from "./Currency";

export class User {
    id: number;
    username: string;
    prefCurrency?: Currency;
}

export interface NewUser {
    email: string;
    username: string;
    password: string;
    prefCurrency?: number;
}
