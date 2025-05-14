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
        const id = req.params.id;
        const {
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
            && (!category || !isNaN(category.id))
            && (!description
                || (typeof(description) === 'string' && description.length < 500))
            && !isNaN(Date.parse(creationTime))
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
    const {
        date,
        amount,
        currency,
        category,
        description,
    } = req.body;

    if (!isNaN(Date.parse(date))
        && !isNaN(amount)
        && (!currency || !isNaN(currency.id))
        && (!category || !isNaN(category.id))
        && (!description
            || (typeof(description) === 'string' && description.length < 500))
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
