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
        const id = params.id as string;
        const kind = params.kind as 'user' | 'group';

        const expense: Expense = await ExpenseCtrl.read(id);

        this.id = this.expense.id;
        this.date = this.expense.date.toISOString().split('T')[0];
        this.amount = this.expense.amount;
        this.currency = this.expense.currency;
        this.category = this.expense.category;
        this.description = this.expense.description;

        this.currencies = await CurrencyCtrl.readAll();
        this.categories = await CategoryCtrl.readAll(kind, this.auth.userId());
        this.receipts = this.expense.receipts;
    }

    expense: Expense;

    id: string;
    date: string;
    amount: number;
    currency: Currency;
    category: Category;
    description: string;
    receipts: Receipt[];

    newFile: File;

    currencies: Currency[];
    categories: Category[];

    constructor(private auth: Auth) {}

    update() {}
    back() {}
}
