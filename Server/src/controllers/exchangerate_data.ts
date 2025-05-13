import { ExchangeRate } from "../models/exchangerate";
import { executeQuery } from "./utils";

export const selectRate = async (from: number, to: number): Promise<ExchangeRate | null> => {
    const query = `
        SELECT *
        FROM _exchange_rate
        WHERE (_from_id = $1 AND _to_id = $2)
            (OR _from_id = $2 AND _to_id = $1);
    `;
    const res = await executeQuery(query, [from, to]);
    if (!res || res.rowCount !== 1) {
        return null;
    }
    const r = res.rows.pop();
    const rate = ExchangeRate.fromRow(r);
    const isReverse: boolean = rate.fromId !== from;

    const dbTimestamp = new Date(rate.timestamp);
    const now = new Date();
    const dayInMs = 24 * 60 * 60 * 1000;
    const oneDayAgo = new Date(now.getTime() - dayInMs);

    if (oneDayAgo < dbTimestamp) {
        return isReverse ? rate.reverse() : rate;
    }

    const newRate = 1.0; // TODO api call
    const updatedRate = await updateRate(rate.id, newRate, now);
    if (updatedRate) {
        return isReverse ? updatedRate.reverse(): updatedRate;
    }
    return null;
};

const updateRate = async (
    id: number, rate: number, timestamp: Date
): Promise<ExchangeRate | null> => {
    const query = `
        UPDATE exchangeRate
        SET _timestamp = $2,
            _rate = $3
        WHERE _id = $1
        RETURNING *;
    `;
    const params = [id, timestamp.toISOString(), rate];
    const res = await executeQuery(query, params);
    if (res && res.rowCount === 1) {
        const r = res.rows.pop();
        return ExchangeRate.fromRow(r);
    }
    return null;
};
