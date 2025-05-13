import { NewReceipt, Receipt } from "../models/receipt";
import { executeQuery } from "./utils";

export const insertReceipt = async (r: NewReceipt, eId: number): Promise<string | null> => {
    const query = `
        INSERT INTO _receipt (_expense_id, _mimetype, _size, _bytes)
        VALUES ($1, $2, $3, $4)
        RETURNING _id;
    `;

    const res = await executeQuery(query, [eId, r.mimeType, r.bytes.length, r.bytes]);
    if (res && res.rowCount === 1) {
        return res.rows.pop()._id;
    }
    return null;
}

export const selectReceipts = async (expenseId: string): Promise<Receipt[] | null> => {
    const query = `
        SELECT _id, _mimetype, _size
        FROM _receipt
        WHERE _expense_id = $1;
    `;
    const res = await executeQuery(query, [expenseId]);
    if (res && res.rowCount !== 0) {
        return res.rows.map(r => Receipt.fromRow(r));
    }
    return null;
}

export const selectReceipt = async (id: string): Promise<Receipt | null> => {
    const query = `
        SELECT _id, _mimetype, _size
        FROM _receipt
        WHERE _id = $1;
    `;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount !== 0) {
        const r = res.rows.pop();
        return new Receipt(r._id, r._mimetype, r._size);
    }
    return null;
};

export const selectReceiptFile = async (id: string): Promise<Uint8Array | null> => {
    const query = `
        SELECT _bytes
        FROM _receipt
        WHERE _id = $1;
    `;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        return res.rows.pop()._bytes;
    }
    return null;
}

export const deleteReceipt = async (id: string): Promise<boolean> => {
    const query = `
        DELETE FROM _expense WHERE _id = $1;
    `;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}
