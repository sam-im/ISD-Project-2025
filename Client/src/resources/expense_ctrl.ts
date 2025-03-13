import { IExpense } from "./iexpense";

export class ExpenseCtrl {
    static url: string = 'http://localhost:8000/api/expenses/';

    static async create(date: Date, amount: number) {
        await fetch(this.url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({date: date, amount: amount})
        });
    }
    static async readAll(): Promise<IExpense[]> {
        const res = await fetch(this.url);
        const data = res.json();
        return data;
    }

    static async update(e: IExpense) {
        const url = this.url + e.uuid;
        await fetch(url, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({date: e.date, amount: e.amount})
        });
    }

    static async delete(uuid: string) {
        const url = this.url + uuid;
        await fetch(url, {
            method: 'DELETE'
        });
    }
}
