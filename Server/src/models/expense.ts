import { IExpense } from "./i_expense";

export class Expense implements IExpense {
    uuid: string;
    amount: number;
    date: Date;

    constructor(uuid: string, date: Date, amount: number) {
        this.uuid = uuid;
        this.date = date;
        this.amount = amount;
    }

    static fromRow(row: any): Expense {
        return new Expense(
            row.id,
            row.date,
            row.amount,
        );
    }
}
