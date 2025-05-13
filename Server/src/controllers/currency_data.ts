import { Currency } from "../models/currency";
import { executeQuery } from "./utils";

export const selectCurrency = async (id: number): Promise<Currency | null> => {
    const query = `SELECT * FROM _currency WHERE _id = $1`;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        const c = res.rows.pop();
        return new Currency(c._id, c._code, c._name);
    }
    return null;
}

export const selectCurrencies = async (): Promise<Currency[] | null> => {
    const query = `SELECT * FROM _currency;`
    const res = await executeQuery(query, []);
    if (res && res.rowCount !== 0) {
        return res.rows.map(c => new Currency(c._id, c._code, c._name));
    }
    return null;
}
