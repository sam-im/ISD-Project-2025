import { Receipt } from "../global/Receipt";
import { authHeader } from "./Auth";

export class ReceiptCtrl {
    static url = 'http://localhost:8000/api';

    static async fromId(r: Receipt): Promise<File | null> {
        const res = await fetch(`${this.url}/receipt/${r.id}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            // TODO
            return null;
        }
    }
}
