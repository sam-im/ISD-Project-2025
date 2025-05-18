import { executeQuery } from './utils';
import { Expense, NewExpense } from '../models/expense';
import Pool from './data_access';
import { Category } from '../models/category';
import { Currency } from '../models/currency';
import { selectReceipts } from './receipt_data';
import { Receipt } from '../models/receipt';
import { User } from '../models/user';

export const insertExpense = async(authUser: User, e: NewExpense, kind: string, ownerId: number): Promise<string | null> => {
    if (kind === 'user' && authUser.id !== ownerId) {
        return null;
    } else if (kind === 'group') {
        const authQuery = `
            SELECT 1
            FROM _group g
            WHERE g._id = $1
                AND (
                    g._owner_id = $2
                    OR EXISTS (
                        SELECT 1 FROM _member_of m
                        WHERE m._group_id = g._id AND m._user_id = $2
                    )
                )
            LIMIT 1;
        `;
        const authResult = await executeQuery(authQuery, [ownerId, authUser.id]);
        if (!authResult || authResult.rowCount === 0) {
            return null;
        }
    }

    const client = await Pool.connect();
    let id;
    try {
        await client.query('BEGIN');
        let query = `
            INSERT INTO _expense (
                _date, _amount, _currency_id, _category_id, _description
            ) VALUES ($1, $2, $3, $4, $5)
            RETURNING _id
        `;
        const catId = e.category ? e.category.id : null;
        let params = [e.date, e.amount, e.currency.id, catId, e.description];
        const res = await client.query(query, params);
        id = res.rows[0]._id;

        const tableName = kind === "user" ? "_user_expense" : "_group_expense";
        query = `
            INSERT INTO ${tableName} (_id, _owner_id) VALUES ($1, $2)
        `;
        params = [id, ownerId];
        await client.query(query, params);

        await client.query('COMMIT;');
    } catch (err) {
        console.log(err);
        await client.query('ROLLBACK;');
        return null;

    } finally {
        client.release();
    }

    return id;
}
export const selectExpense = async (authUser: User, id: string): Promise<Expense | null> => {
    const authQuery = `
        SELECT 1
        FROM _expense e
            LEFT JOIN _user_expense ue ON e._id = ue._id
            LEFT JOIN _group_expense ge ON e._id = ge._id
            LEFT JOIN _group g ON ge._owner_id = g._id
        WHERE e._id = $1
            AND (
                ue._owner_id = $2
                OR (g._owner_id = $2
                    OR EXISTS (
                        SELECT 1 FROM _member_of m
                        WHERE m._group_id = g._id AND m._user_id = $2 )))
        LIMIT 1;
    `;

    const authResult = await executeQuery(authQuery, [id, authUser.id]);
    if (!authResult || authResult.rowCount === 0) {
        return null;
    }

    const query = `
        SELECT  e._id,
                e._date,
                e._amount,
                e._currency_id AS _currency_id,
                c._code AS _currency_code,
                c._name AS _currency_name,
                e._category_id AS _category_id,
                cat._name AS _category_name,
                e._description,
                e._creation_time
        FROM _expense AS e
        LEFT JOIN _currency AS c ON c._id = e._currency_id
        LEFT JOIN _category AS cat ON cat._id = e._category_id
        WHERE e._id = $1;
`;

    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        const r = res.rows.pop();
        const cur = new Currency(r._currency_id, r._currency_code, r._currency_name);
        const cat = r._category_id ? new Category(r._category_id, r._category_name) : null;
        const rec = await selectReceipts(authUser, id) ?? [];
        return new Expense(r._id, r._date, r._amount, cur, cat, r._description, rec, r._creation_time);
    }
    return null;
}

export const selectExpenses = async (authUser: User, kind: 'user' | 'group', ownerId: number): Promise<Expense[] | null> => {
    if (kind === 'user' && authUser.id !== ownerId) {
        return null;
    } else if (kind === 'group') {
        const authQuery = `
            SELECT 1
            FROM _group g
            WHERE g._id = $1
                AND (
                    g._owner_id = $2
                    OR EXISTS (
                        SELECT 1 FROM _member_of m
                        WHERE m._group_id = g._id AND m._user_id = $2
                    )
                )
            LIMIT 1;
        `;
        const authResult = await executeQuery(authQuery, [ownerId, authUser.id]);
        if (!authResult || authResult.rowCount === 0) {
            return null;
        }
    }

    const tableName = kind === 'user' ? '_user_expense' : '_group_expense';
    const query = `
        SELECT  _e._id,
                _e._date,
                _e._amount,
                _e._description,
                _e._creation_time,

                JSON_BUILD_OBJECT(
                    '_id', _c._id,
                    '_code', _c._code,
                    '_name', _c._name
                ) AS _currency,

                JSON_BUILD_OBJECT(
                    '_id', _cat._id,
                    '_name', _cat._name
                ) AS _category,

                (
                    SELECT JSON_AGG(
                        JSON_BUILD_OBJECT(
                            '_id', _r._id,
                            '_mimetype', _r._mimetype,
                            '_size', _r._size
                        )
                    )
                    FROM _receipt AS _r
                    WHERE _r._expense_id = _e._id
                ) AS _receipts

        FROM _expense AS _e
        JOIN ${tableName} AS _kind ON _e._id = _kind._id
        LEFT JOIN _currency AS _c ON _c._id = _e._currency_id
        LEFT JOIN _category AS _cat ON _cat._id = _e._category_id
        WHERE _kind._owner_id = $1 ;
    `;
    const res = await executeQuery(query, [ownerId]);

    if (res) {
        const sortedRows = res.rows.sort((a: any, b: any) => {
            const at = Date.parse(a._creation_time);
            const bt = Date.parse(b._creation_time);
            if (at < bt) {
                return -1;
            } else if (at > bt) {
                return 1;
            } else {
                return 0;
            }
        });
        // let cutRows = sortedRows.slice(limit * page, (limit * page) + limit);
        return sortedRows.map(r => {
            const cu = new Currency(r._currency._id, r._currency._code, r._currency._name);
            const ca = r._category ? new Category(r._category._id, r._category._name) : null;
            const recs: Receipt[] = Array.isArray(r._receipts)
                ? r._receipts.map((rec: any) =>
                    new Receipt(rec._id, rec._mimetype, rec._size)
                )
                : [];
            return new Expense(r._id, r._date, r._amount, cu, ca, r._description, recs, r._creation_time);
        });
    }
    return null;
}

export const updateExpense = async (authUser: User, e: Expense): Promise<boolean | null> => {
    const authQuery = `
        SELECT 1
        FROM _expense e
            LEFT JOIN _user_expense ue ON e._id = ue._id
            LEFT JOIN _group_expense ge ON e._id = ge._id
            LEFT JOIN _group g ON ge._owner_id = g._id
        WHERE e._id = $1
            AND (
                ue._owner_id = $2
                OR (g._owner_id = $2
                    OR EXISTS (
                        SELECT 1 FROM _member_of m
                        WHERE m._group_id = g._id AND m._user_id = $2)))
        LIMIT 1;
    `;

    const authResult = await executeQuery(authQuery, [e.id, authUser.id]);
    if (!authResult || authResult.rowCount === 0) {
        return null;
    }

    const query = `
        UPDATE _expense
        SET _date = $2,
            _amount = $3,
            _currency_id = $4,
            _category_id = $5,
            _description = $6
        WHERE _id = $1;
    `;
    const categoryId = e.category ? e.category.id : null;
    const params = [e.id, e.date, e.amount, e.currency.id, categoryId, e.description];
    const res = await executeQuery(query, params);

    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}

export const deleteExpense = async (authUser: User, id: string): Promise<boolean | null> => {
    const authQuery = `
        SELECT 1
        FROM _expense e
            LEFT JOIN _user_expense ue ON e._id = ue._id
            LEFT JOIN _group_expense ge ON e._id = ge._id
            LEFT JOIN _group g ON ge._owner_id = g._id
        WHERE e._id = $1
            AND (
                ue._owner_id = $2
                OR (g._owner_id = $2
                    OR EXISTS (
                        SELECT 1 FROM _member_of m
                        WHERE m._group_id = g._id AND m._user_id = $2)))
        LIMIT 1;
    `;

    const authResult = await executeQuery(authQuery, [id, authUser.id]);
    if (!authResult || authResult.rowCount === 0) {
        return null;
    }

    const query = `
        DELETE FROM _expense WHERE _id = $1;
    `;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}
