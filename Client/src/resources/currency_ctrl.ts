import { Currency } from "../global/Currency";

export class CurrencyCtrl {
    static currencies: Currency[] = [
        { id: 1, code: "chf", name: "Swiss Franc" },
        { id: 2, code: "eur", name: "Euro" }
    ];

    static fromId(id: number): Currency {
        return this.currencies.find((c) => c.id == id)
    }

    static getCurrencies(): Currency[] {
        return this.currencies;
    }

//    static getDefault(): Currency {
//        return this.currencies.at(0);
//    }
}
