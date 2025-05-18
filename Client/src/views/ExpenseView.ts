import { Category } from "../global/Category";
import { Currency } from "../global/Currency";
import { CategoryCtrl } from "../resources/CategoryCtrl";
import { CurrencyCtrl } from "../resources/CurrencyCtrl";

import { inject, resolve } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent, IRouter, Parameters } from "@aurelia/router";
import { Expense } from "../global/Expense";
import { ExpenseCtrl } from "../resources/ExpenseCtrl";
import { Receipt, NewReceipt } from "../global/Receipt";
import { ReceiptCtrl } from "../resources/ReceiptCtrl";

@inject(Auth)
export class ExpenseView implements IRouteableComponent {
    canLoad() {
        if (this.auth.isLoggedIn) {
            return true;
        } else { return '/login'; }
    }

    async loading(params: Parameters) {
        this.kind = params.kind as 'user' | 'group';
        this.owner_id = Number.parseInt(params.owner_id as string);
        this.param_id = params.id as string;
        await this.refreshView();
    }

    private router: IRouter = resolve(IRouter);

    param_id: string;
    kind: 'user' | 'group';
    owner_id: number;

    expense: Expense;

    dateField: string;
    amountField: number;
    currencyField: Currency;
    categoryField: Category;
    descriptionField: string;
    receiptsField: Receipt[];

    newFile: File = null;

    currencies: Currency[];
    categories: Category[];

    constructor(private auth: Auth) {}

    async refreshView() {
        this.currencies = await CurrencyCtrl.readAll();
        this.categories = await CategoryCtrl.readAll(this.kind, this.owner_id);
        this.expense = await ExpenseCtrl.read(this.param_id);

        this.dateField = this.expense.date.toISOString().split('T')[0];
        this.amountField = this.expense.amount;
        this.currencyField = this.currencies.find(c => c.id === this.expense.currency.id);
        this.categoryField = this.categories.find(c => c.id === this.expense.category?.id) ?? null;
        this.descriptionField = this.expense.description;
        this.receiptsField = this.expense.receipts;

        this.newFile = null;
    }

    async update() {
        this.expense.date = new Date(this.dateField);
        this.expense.amount = this.amountField;
        this.expense.currency = this.currencyField;
        this.expense.category = this.categoryField;
        this.expense.description = this.descriptionField;
        ExpenseCtrl.update(this.expense);
        if (this.newFile) {
            await this.createReceipt(this.param_id, this.newFile);
        }
        this.refreshView();
    }

    async createReceipt(id: string, f: File) {
        const r: NewReceipt = { file: f[0] };
        await ReceiptCtrl.createReceipt(id, r);
        this.refreshView();
    }

    async open(r: Receipt) {
        const file = await ReceiptCtrl.readReceiptFile(r);
        const url = URL.createObjectURL(file);
        window.open(url, "_blank");
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
    }

    deleteReceipt() {}

    back() {
        this.router.back();
    }
}
