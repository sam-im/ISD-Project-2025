import { NewReceipt, Receipt } from "../global/Receipt";
import { authHeader } from "./Auth";

export class ReceiptCtrl {
    static url = 'http://localhost:8000/api';

    static async createReceipt(expenseId: string, r: NewReceipt): Promise<void> {
        await fetch(`${this.url}/expense/${expenseId}/receipts`, {
            method: 'POST',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(r)
        });
    }

    static async readReceiptFile(r: Receipt): Promise<File | null> {
        const res = await fetch(`${this.url}/receipt/${r.id}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            const buffer = await res.arrayBuffer();
            const bytes = new Uint8Array(buffer);
            const file = new File([bytes], r.id, { type: r.mimeType });
            return file;
        } else {
            return null;
        }
    }
}
