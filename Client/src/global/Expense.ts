import { Category } from "./Category";
import { Currency } from "./Currency";
import { NewReceipt, Receipt } from "./Receipt";

export class Expense {
    id: string;
    date: Date;
    amount: number;
    currency: Currency;
    creationTime: Date;
    description?: string;
    category?: Category;
    receipts?: Receipt[];
}

export interface NewExpense {
    date: string;
    amount: number;
    currency: number;
    description?: string;
    category?: number;
    receipts?: NewReceipt[];
}
