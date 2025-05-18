import { Category } from "../global/Category";
import { Currency } from "../global/Currency";
import { Expense, NewExpense } from "../global/Expense";
import { CategoryCtrl } from "../resources/CategoryCtrl";
import { CurrencyCtrl } from "../resources/CurrencyCtrl";

import { Auth } from "../resources/Auth";
import { inject, resolve } from "aurelia";
import { IRouteableComponent, IRouter, Parameters } from "@aurelia/router";
import { ExpenseCtrl } from "../resources/ExpenseCtrl";

interface ExpenseView extends Expense {
    isSelected: boolean,
    isUpdatable: boolean,
    prettyDate: string;
}

@inject(Auth)
export class Expenses implements IRouteableComponent {

    canLoad() {
        if (this.auth.isLoggedIn) {
            return true;
        } else { return '/login'; }
    }

    async loading(params: Parameters) {
        const id = params.id as string;
        const kind = params.kind as string;

        if (kind && id) {
            this.kind = kind as 'user' | 'group';
            this.ownerId = Number.parseInt(id);
        } else {
            this.kind = 'user';
            this.ownerId = this.auth.uId();
        }
        await this.refreshView();
    }

    private router: IRouter = resolve(IRouter);

    kind: 'user' | 'group';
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

    async refreshView() {
        this.categories = await CategoryCtrl.readAll(this.kind as 'user' | 'group', this.ownerId);
        this.currencies = await CurrencyCtrl.readAll();
        this.newDate = new Date().toISOString().split('T')[0];

        const data = ExpenseCtrl.readAll(this.kind, this.ownerId);
        data.then(r => {
            this.expenses = r.map(e => {
                const exp = e as ExpenseView;
                exp.isSelected  = false;
                exp.isUpdatable = false;
                exp.prettyDate = exp.date.toISOString().split('T')[0];
                return exp;
            });
        }).catch(err => {
            console.log(err);
        });
    }

    async delete(e: ExpenseView) {
        await ExpenseCtrl.delete(e);
        this.refreshView();
    }

    async deleteSelected() {
        const selectedExpenses = this.expenses.filter(e => e.isSelected);
        await Promise.all(selectedExpenses.map(e => ExpenseCtrl.delete(e)));
        this.refreshView();
    }

    async create() {
        const e: NewExpense = {
            date: (new Date(this.newDate)).toISOString().split('T')[0],
            amount: this.newAmount,
            currency: this.newCurrency,
            description: this.newDescription,
            category: this.newCategory,
        };
        await ExpenseCtrl.create(e, this.kind as "user" | "group", this.ownerId);
        this.refreshView();
    }

    async update(e: ExpenseView) {
        if (e.isUpdatable) {
            e.date = new Date(e.prettyDate);
            await ExpenseCtrl.update(e);
            e.isUpdatable = false;
            this.refreshView();
        } else {
            e.isUpdatable = true;
        }
    }

    details(e: Expense) {
        this.router.load(`/expense/${this.kind}/${this.ownerId}/${e.id}`);
    }
}
