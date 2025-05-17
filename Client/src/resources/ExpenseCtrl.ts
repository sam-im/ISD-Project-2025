import { Expense, NewExpense } from "../global/Expense";
import { authHeader } from "./Auth";

export class ExpenseCtrl {
    static url: string = 'http://localhost:8000/api';

    static async create(e: NewExpense, kind: "user" | "group", ownerId: number) {
        await fetch(`${this.url}/expenses/${kind}/${ownerId}`, {
            method: 'POST',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(e)
        });
    }

    static async read(id: string): Promise<Expense> {
        const res = await fetch(`${this.url}/expense/${id}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            const data = await res.json();
            return Expense.fromJson(data);
        }
        console.log('fetch failed in ExpenseCtr.read')
        return null;
    }

    static async readAll(kind: string, ownerId: number): Promise<Expense[]> {
        const res = await fetch(`${this.url}/expenses/${kind}/${ownerId}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            const data = await res.json();
            return data.map((e: any) => Expense.fromJson(e));

        }
        console.log('fetch failed in ExpenseCtrl.readAll');
        return [];
    }

    static async update(e: Expense) {
        await fetch(`${this.url}/expense/${e.id}`, {
            method: 'PUT',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(e)
        });
    }

    static async delete(e: Expense) {
        await fetch(`${this.url}/expense/${e.id}`, {
            method: 'DELETE',
            headers: { 'Authorization': authHeader() }
        });
    }
}
