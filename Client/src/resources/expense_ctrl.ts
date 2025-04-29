import { ExpenseDTO, NewExpenseDTO } from "../global/Expense";

export class ExpenseCtrl {
    static expenses: ExpenseDTO[] = [
        {
            id: "uuid-1",
            date: "01-01-2025",
            amount: 2.5,
            currencyId: 1,
            categoryId: 1,
            description: "desc 1",
            creationTime: "10-10-2000",
            receiptIds: [],
            kind: "user",
            ownerId: 1
        }
    ];
    static nextId: number = 0;

    static create(e: NewExpenseDTO) {
        this.nextId = this.nextId + 1;
        const expense: ExpenseDTO = {
            id: "uuid-" + this.nextId.toString(),
            date: e.date,
            amount: e.amount,
            currencyId: e.currencyId,
            creationTime: (new Date).toISOString(),
            description: e.description,
            categoryId: e.categoryId,
            receiptIds: e.receiptIds,
            kind: e.kind,
            ownerId: e.ownerId,
        };
        this.expenses.push(expense);
    }

    static read(id: string): ExpenseDTO {
        return this.expenses.find(e => e.id === id);
    }

    static readAll(kind: string, ownerId: number): ExpenseDTO[] {
        return this.expenses
            .filter(e => e.kind === kind && e.ownerId === ownerId);
    }

    static update(e: ExpenseDTO) {
        const i = this.expenses.findIndex(expense => expense.id === e.id);
        this.expenses[i] = e;
    }

    static delete(e: ExpenseDTO) {
        this.expenses = this.expenses.filter(expenses => expenses.id !== e.id);
    }
}
