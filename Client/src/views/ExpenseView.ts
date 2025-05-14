import { Category } from "../global/Category";
import { Currency } from "../global/Currency";
import { CategoryCtrl } from "../resources/CategoryCtrl";
import { CurrencyCtrl } from "../resources/CurrencyCtrl";

import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent, Parameters } from "@aurelia/router";
import { Expense } from "../global/Expense";
import { ExpenseCtrl } from "../resources/ExpenseCtrl";
import { Receipt } from "../global/Receipt";

@inject(Auth)
export class ExpenseView implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    async loading(params: Parameters) {
        this.param_id = params.id as string;
        this.kind = params.kind as 'user' | 'group';
        this.refreshView();
    }

    param_id: string;
    kind: 'user' | 'group';

    expense: Expense;

    id: string;
    date: string;
    amount: number;
    currency: Currency;
    category: Category;
    description: string;
    receipts: Receipt[];

    newFile: File = null;

    currencies: Currency[];
    categories: Category[];

    constructor(private auth: Auth) {}

    async refreshView() {
        this.expense = await ExpenseCtrl.read(this.id);

        this.id = this.expense.id;
        this.date = this.expense.date.toISOString().split('T')[0];
        this.amount = this.expense.amount;
        this.currency = this.expense.currency;
        this.category = this.expense.category;
        this.description = this.expense.description;

        this.currencies = await CurrencyCtrl.readAll();
        this.categories = await CategoryCtrl.readAll(this.kind, this.auth.userId());
        this.receipts = this.expense.receipts;
    }

    async update() {
        this.expense.date = new Date(this.date);
        this.expense.amount = this.amount;
        this.expense.currency = this.currency;
        this.expense.category = this.category;
        this.expense.description = this.description;
        ExpenseCtrl.update(this.expense);
        if (this.newFile) {
            await this.createReceipt(this.newFile);
        }
        this.refreshView();
    }

    // TODO
    async createReceipt(f: File) {}
    deleteReceipt() {}
    back() {}
}
