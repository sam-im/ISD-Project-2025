import { CategoryCtrl } from "../resources/CategoryCtrl";
import { CurrencyCtrl } from "../resources/CurrencyCtrl";
import { ReceiptCtrl } from "../resources/ReceiptCtrl";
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

    static fromDTO(dto: ExpenseDTO): Expense {
        const e = new Expense();
        e.id = dto.id;
        e.date = new Date(dto.date);
        e.amount = dto.amount;
        e.currency = CurrencyCtrl.fromId(dto.currencyId);
        e.creationTime = new Date(dto.creationTime);
        e.description = dto.description ?? "";
        e.category = dto.categoryId
            ? CategoryCtrl.read(dto.categoryId)
            : null;
        e.receipts = dto.receiptIds
            ? dto.receiptIds.map(id => ReceiptCtrl.fromId(id))
            : [];
        e.kind = dto.kind;
        e.ownerId = dto.ownerId;
        return e;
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
