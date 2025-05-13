import { Currency } from "../global/Currency";

export class CurrencyCtrl {
    static url = 'http://localhost:8000/api';

    static async readAll(): Promise<Currency[]> {
        const res = await fetch(`${this.url}/currencies`);
        if (res.ok) {
            const data = await res.json();
            return data.map((c: any) => Currency.fromJson(c))
        }
        console.log('error: fetch failed while reading currencies');
        return [];
    }
}
