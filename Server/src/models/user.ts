import { Request } from "express";
import { QueryResultRow } from "pg";
import { Currency } from "./currency";

export class User {
    id: number;
    username: string;
    prefCurrency: Currency | null;

    constructor(id: number, username: string, prefCurrency: Currency | null) {
        this.id = id;
        this.username = username;
        this.prefCurrency = prefCurrency;
    }

    static fromRow(r: QueryResultRow): User {
        return new User(r._id, r._username, r._currency);
    }

    static fromReq(req: Request): User | null {
        const id: number = req.body.id;
        const username: string = req.body.username;
        const prefCurrency: Currency = req.body.prefCurrency;

        if (!Number.isNaN(id)
            && typeof(username) === 'string'
            && username.length >= 4
            && username.length < 64
            && (!prefCurrency || !isNaN(prefCurrency.id))
        ) {
            return {
                id,
                username,
                prefCurrency
            }
        }
        return null;
    }
}

export type NewUser = Omit<User, 'id' | 'prefCurrency'> & {
    password: string;
};

export const newUserFromBody = (req: Request): NewUser | null => {
    let {
        username,
        password,
    } = req.body;

    if (typeof(username) === 'string'
        && username.length >= 4
        && username.length < 64
        && typeof(password) === 'string'
        && password.length >= 4
        && password.length < 64
    ) {
        return {
            username,
            password,
        };
    }
    return null;
};
