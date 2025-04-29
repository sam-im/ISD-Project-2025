import { Category } from "../global/Category";
import { Currency } from "../global/Currency";
import { CategoryCtrl } from "../resources/category_ctrl";
import { CurrencyCtrl } from "../resources/currency_ctrl";

import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent, Parameters } from "@aurelia/router";
import { Expense, ExpenseDTO } from "../global/Expense";
import { ExpenseCtrl } from "../resources/expense_ctrl";

@inject(Auth)
export class ExpenseView implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    loading(params: Parameters) {
        const id = params.id as string;

        const expense: ExpenseDTO = ExpenseCtrl.read(id);
        this.expense = Expense.fromDTO(expense);

        this.id = this.expense.id;
        this.date = this.expense.date.toISOString().split('T')[0];
        this.amount = this.expense.amount;
        this.currency = this.expense.currency;
        this.category = this.expense.category;
        this.description = this.expense.description;

        this.currencies = CurrencyCtrl.getCurrencies();
        this.categories = CategoryCtrl.readAll(this.expense.kind, this.expense.ownerId);
        this.receipts = [];
    }

    expense: Expense;

    id: string;
    date: string;
    amount: number;
    currency: Currency;
    category: Category;
    description: string;
    receipts: File[];

    newFile: File;

    currencies: Currency[];
    categories: Category[];

    constructor(private auth: Auth) {}

    create() {}
    update() {}
    back() {}
}
