import { Currency } from "./Currency";

export class User {
    id: number;
    username: string;
    prefCurrency: Currency | null;

    static fromJson(j: any): User {
        return {
            id: j.id,
            username: j.username,
            prefCurrency: j.prefCurrency ?? null
        }
    }
}

export type NewUser = Omit<User, 'id' | 'prefCurrency'> & {
    password: string;
};
