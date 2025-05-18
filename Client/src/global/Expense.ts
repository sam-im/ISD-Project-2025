import { Category } from "./Category";
import { Currency } from "./Currency";
import { Receipt } from "./Receipt";

export class Expense {
    id: string;
    date: Date;
    amount: number;
    currency: Currency;
    category: Category | null;
    description: string;
    receipts: Receipt[];
    creationTime: Date;

    static fromJson(j: any): Expense {
        const e = new Expense();
        e.id = j.id;
        e.date = new Date(j.date);
        e.amount = j.amount;
        e.currency = { id: j.currency.id, code: j.currency.code, name: j.currency.name };
        e.description = j.description ?? "";
        e.category = j.category
            ? { id: j.category.id, name: j.category.name }
            : null;
        e.receipts = j.receipts
            ? j.receipts.map((r: any) => ({
                id: r.id,
                mimeType: r.mimeType,
                size: r.size
            }))
            : [];
        e.creationTime = j.creationTime
        return e;
    }
}

export type NewExpense = Omit<Expense, 'id' | 'creationTime' | 'receipts' | 'date'> & {
    date: string;
};
