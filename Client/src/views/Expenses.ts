import { Category } from "../global/Category";
import { Currency } from "../global/Currency";
import { Expense, NewExpenseDTO } from "../global/Expense";
import { CategoryCtrl } from "../resources/category_ctrl";
import { CurrencyCtrl } from "../resources/currency_ctrl";
import { ExpenseCtrl } from "../resources/expense_ctrl";

import { Auth } from "../resources/Auth";
import { inject } from "aurelia";
import { IRouteableComponent, Parameters } from "@aurelia/router";

interface ExpenseView extends Expense {
    isSelected: boolean,
    isUpdatable: boolean,
    prettyDate: string;
}

@inject(Auth)
export class Expenses implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    loading(params: Parameters) {
        const id = params.id as string;
        const kind = params.kind as string;

        if (kind && id) {
            this.kind = kind;
            this.ownerId = Number.parseInt(id);
        } else {
            this.kind = "user";
            this.ownerId = 1;  // TODO: retrieve from Auth
        }
        this.newDate = new Date().toISOString().split('T')[0];
        this.categories = CategoryCtrl.readAll(this.kind as "user" | "group", this.ownerId);
        this.currencies = CurrencyCtrl.getCurrencies();
        this.refreshView();
    }

    kind: string;
    ownerId: number;

    // new expense inputs
    newDate: string;
    newAmount: number;
    newCurrency: Currency;
    newDescription: string;
    newCategory: Category;

    // new expense options
    currencies: Currency[];
    categories: Category[];

    // list of existing expenses
    expenses: ExpenseView[];

    constructor(private auth: Auth) {}

    toggleAll() {
        this.expenses.forEach(e => e.isSelected = !e.isSelected);
    }

    refreshView() {
        const data = ExpenseCtrl.readAll(this.kind, this.ownerId);
        this.expenses = data.map(dto => {
            const exp = Expense.fromDTO(dto) as ExpenseView;
            exp.isSelected  = false;
            exp.isUpdatable = false;
            exp.prettyDate = exp.date.toISOString().split('T')[0];
            return exp;
        });
    }

    delete(e: ExpenseView) {
        ExpenseCtrl.delete(e.toDTO());
        this.refreshView();
    }

    deleteSelected() {
        this.expenses
            .filter(e => e.isSelected)
            .map(e => ExpenseCtrl.delete(e.toDTO()));
        this.refreshView();
    }

    create() {
        const e: NewExpenseDTO = {
            date: (new Date(this.newDate)).toISOString().split('T')[0],
            amount: this.newAmount,
            currencyId: this.newCurrency.id,
            description: this.newDescription,
            categoryId: this.newCategory.id,
            receiptIds: [],
            kind: this.kind as "user" | "group",
            ownerId: this.ownerId
        };
        ExpenseCtrl.create(e);
        this.refreshView();
    }

    update(e: ExpenseView) {
        if (e.isUpdatable) {
            e.date = new Date(e.prettyDate);
            ExpenseCtrl.update(e.toDTO());
            e.isUpdatable = false;
            this.refreshView();
        } else {
            e.isUpdatable = true;
        }
    }

    details() {}
}
