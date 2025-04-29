import { CategoryCtrl } from "../resources/category_ctrl";
import { CurrencyCtrl } from "../resources/currency_ctrl";
import { ReceiptCtrl } from "../resources/receipt_ctrl";
import { Category } from "./Category";
import { Currency } from "./Currency";
import { Receipt } from "./Receipt";

export class Expense {
    id: string;
    date: Date;
    amount: number;
    currency: Currency;
    creationTime: Date;
    description: string;
    category: Category;
    receipts: Receipt[];
    kind: "user" | "group";
    ownerId: number;

    static fromDTO(e: ExpenseDTO): Expense {
        const exp = new Expense();
        exp.id = e.id;
        exp.date = new Date(e.date);
        exp.amount = e.amount;
        exp.currency = CurrencyCtrl.fromId(e.currencyId);
        exp.creationTime = new Date(e.creationTime);
        exp.description = e.description ?? "";
        exp.category = e.categoryId != null
            ? CategoryCtrl.read(e.categoryId)
            : null;
        exp.receipts = e.receiptIds
            ? e.receiptIds.map(id => ReceiptCtrl.fromId(id))
            : [];
        exp.kind = e.kind;
        exp.ownerId = e.ownerId;
        return exp;
    }

    toDTO(): ExpenseDTO {
        const dto: ExpenseDTO = {
            id: this.id,
            date: this.date.toISOString(),
            amount: this.amount,
            currencyId: this.currency.id,
            creationTime: this.creationTime.toISOString(),
            kind: this.kind,
            ownerId: this.ownerId
        };

        if (this.description) {
            dto.description = this.description;
        }
        if (this.category) {
            dto.categoryId = this.category.id;
        }
        if (this.receipts && this.receipts.length > 0) {
            dto.receiptIds = this.receipts.map(r => r.id);
        }

        return dto;
    }
}

export interface ExpenseDTO {
    id: string;
    date: string;
    amount: number;
    currencyId: number;
    creationTime: string;
    description?: string;
    categoryId?: number;
    receiptIds?: string[];
    kind: "user" | "group";
    ownerId: number;
}

export type NewExpenseDTO = Omit<ExpenseDTO, 'id' | 'creationTime'>;
