import { IExpense } from "./i_expense";

export class Expense implements IExpense {
    uuid: string;
    amount: number;
    currency: string;
    date: string;

    constructor(uuid: string, amount: number, currency: string, date: string) {
        this.uuid = uuid;
        this.amount = amount;
        this.currency = currency;
        this.date = date;
    }

    static fromRow(row: any): Expense {
        return new Expense(
            row.uuid,
            row.amount,
            row.currency,
            row.date
        );
    }
}
