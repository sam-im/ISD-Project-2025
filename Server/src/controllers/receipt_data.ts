import { NewReceipt, Receipt } from "../models/receipt";
import { User } from "../models/user";
import { executeQuery } from "./utils";

export const insertReceipt = async (authUser: User, r: NewReceipt, eId: number): Promise<string | null> => {
    const canInsertQuery = `
        SELECT 1
        FROM _expense e
            LEFT JOIN _user_expense ue ON e._id = ue._expense_id
            LEFT JOIN _group_expense ge ON e._id = ge._expense_id
            LEFT JOIN _group g ON ge._owner_id = g._id
        WHERE e._id = $1
        AND (
            ue._owner_id = $2
                OR ge._owner_id = $2
                OR $2 = ANY(COALESCE(g.members, '{}'))
        )
        LIMIT 1;
    `;

    const check = await executeQuery(canInsertQuery, [eId, authUser.id]);
    if (!check || check.rowCount === 0) {
        return null;
    }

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

export const selectReceiptFile = async (authUser: User, id: string): Promise<Uint8Array | null> => {
    const query = `
        SELECT r._bytes
        FROM _receipt r
            JOIN _expense e ON r._expense_id = e._id
            LEFT JOIN _user_expense ue ON e._id = ue._expense_id
            LEFT JOIN _group_expense ge ON e._id = ge._expense_id
            LEFT JOIN _group g ON ge._owner_id = g._id
        WHERE r._id = $1
            AND (
                ue._owner_id = $2
                OR ge._owner_id = $2
                OR $2 = ANY(COALESCE(g.members, '{}'))
            );
    `;
    const res = await executeQuery(query, [id, authUser.id]);
    if (res && res.rowCount === 1) {
        return res.rows.pop()._bytes;
    }
    return null;
}

export const deleteReceipt = async (authUser: User, id: string): Promise<boolean> => {
    const query = `
        DELETE FROM _receipt r
        USING _expense e
            LEFT JOIN _user_expense ue ON e._id = ue._expense_id
            LEFT JOIN _group_expense ge ON e._id = ge._expense_id
            LEFT JOIN _group g ON ge._owner_id = g._id
        WHERE r._id = $1
            AND r._expense_id = e._id
            AND (
                ue._owner_id = $2
                OR ge._owner_id = $2
                OR $2 = ANY(COALESCE(g.members, '{}'))
            );
    `;
    const res = await executeQuery(query, [id, authUser.id]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}
