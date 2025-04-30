import { Receipt } from "../global/Receipt";

export class ReceiptCtrl {
    static receipts: Receipt[] = [];

    static fromId(id: string): Receipt {
        return this.receipts.find(r => r.id === id);
    }
}
