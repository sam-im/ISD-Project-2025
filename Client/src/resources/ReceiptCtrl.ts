import { Receipt } from "../global/Receipt";

export class ReceiptCtrl {
    static url = 'http://localhost:8000/api';

    static async fromId(r: Receipt): Promise<File | null> {
        const res = await fetch(`${this.url}/receipt/${r.id}`);
        if (res.ok) {
            // TODO
            return null;
        }
    }
}
