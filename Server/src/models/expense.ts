import { Request } from "express";
import { isValidUuidV4 } from "./utils";
import { Receipt } from "./receipt";
import { Currency } from "./currency";
import { Category } from "./category";

export class Expense {
    id: string;
    date: string;
    amount: number;
    currency: Currency;
    category: Category | null;
    description: string | null;
    receipts: Receipt[];
    creationTime: string;

    constructor(
        id: string,
        date: string,
        amount: number,
        currency: Currency,
        category: Category | null,
        description: string | null,
        receipts: Receipt[],
        creationTime: string,
    ) {
        this.id = id;
        this.date = date;
        this.amount = amount;
        this.currency = currency;
        this.category = category;
        this.description = description;
        this.receipts = receipts;
        this.creationTime = creationTime;
    }

    static fromReq(req: Request): Expense | null {
        let id = req.params.id;
        let {
            date,
            amount,
            currency,
            category,
            description,
            receipts,
            creationTime
        } = req.body;

        if (
            isValidUuidV4(id)
            && !isNaN(Date.parse(date))
            && !isNaN(amount)
            && !isNaN(currency.id)
            && !isNaN(category.id)
            && description.length < 500
        ) {
            return {
                id,
                date,
                amount,
                currency,
                category,
                description,
                receipts,
                creationTime
            };
        }
        return null;
    }
}

export type NewExpense = Omit<Expense, 'id' | 'creationTime' | 'receipts'>;

export const newExpenseFromBody = (req: Request): NewExpense | null => {
    let {
        date,
        amount,
        currency,
        category,
        description,
    } = req.body;

    if (!isNaN(Date.parse(date))
        && !isNaN(amount)
        && description.length < 500
        && (!currency || !isNaN(currency.id))
        && (!category || !isNaN(category.id))
    ) {
        const ne: NewExpense = {
            date,
            amount,
            currency,
            category,
            description
        };
        return ne;
    }
    return null;
};
