export class ExchangeRate {
    id: number;
    fromId: number;
    toId: number;
    timestamp: string;
    rate: number;

    constructor(
        id: number,
        fromId: number,
        toId: number,
        timestamp: string,
        rate: number
    ) {
        this.id = id;
        this.fromId = fromId;
        this.toId = toId;
        this.timestamp = timestamp;
        this.rate = rate;
    }

    reverse(): ExchangeRate {
        const rev = new ExchangeRate(
            this.id,
            this.toId,
            this.fromId,
            this.timestamp,
            1.0 / this.rate
        );
        return rev;
    }

    static fromRow(r: any): ExchangeRate {
        return new ExchangeRate(
            r._id,
            r._from_id,
            r._to_id,
            r._timestamp,
            r._rate
        );
    }
}
