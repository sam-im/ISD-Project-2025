import { IExpense } from "../resources/iexpense";
import { ExpenseCtrl } from "../resources/expense_ctrl";

// Ext(ended)IExpense
interface ExtIExpense extends IExpense {
    is_selected: boolean,
    is_updatable: boolean,
}

export class ExpensesView {
    expenses: ExtIExpense[];

    constructor() {
        this.expenses = [];
        this.refreshView();
    }

    toggleAll() {
        this.expenses.forEach(e => e.is_selected = !e.is_selected);
    }

    refreshView() {
        ExpenseCtrl.readAll()
            .then(
                data => {
                    this.expenses = data.map(d => ({is_selected: false, is_updatable: false, ...d}));
            }).catch(
                err => {console.log(err)}
            );
    }

    delete(e: ExtIExpense) {
        ExpenseCtrl.delete(e.uuid)
            .then(() => this.refreshView())
            .catch(err => console.log(err));
    }

    deleteSelected() {
        const promises = this.expenses
            .filter(e => e.is_selected)
            .map(e => ExpenseCtrl.delete(e.uuid));

        Promise.all(promises)
            .then(() => this.refreshView())
            .catch(err => console.log(err));
    }

    create(date: Date, amount: number) {
        ExpenseCtrl.create(date, amount)
            .then(() => this.refreshView())
            .catch(err => console.log(err));
    }

    update(e: ExtIExpense) {
        if (e.is_updatable) {
            ExpenseCtrl.update(e)
                .then(() => this.refreshView())
                .catch(err => console.log(err));
            e.is_updatable = false;
        } else {
            e.is_updatable = true;
        }
    }
}
