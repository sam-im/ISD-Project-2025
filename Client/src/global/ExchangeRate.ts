import { Currency } from "./Currency";

export class ExchangeRate {
    id: number;
    timestamp: Date;
    from: Currency;
    to: Currency;
    rate: number;
}
