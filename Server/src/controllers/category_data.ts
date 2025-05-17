import { Category, NewCategory } from "../models/category";
import { executeQuery } from "./utils";
import Pool from './data_access';
import { User } from "../models/user";

export const insertCategory = async (
    authUser: User,
    c: NewCategory,
    kind: 'user' | 'group',
    ownerId: number
): Promise<number | null> => {

    const client = await Pool.connect();
    let id;
    let query;
    let res;
    const tableName = kind === 'user' ? '_user_category' : '_group_category';

    try {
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
            const authResult = await client.query(authQuery, [ownerId, authUser.id]);
            if (!authResult || authResult.rowCount === 0) {
                return null;
            }
        }

        await client.query('BEGIN');
        query = `INSERT INTO _category (_name) VALUES ($1) RETURNING _id`;

        res = await client.query(query, [c.name]);
        id = res.rows.pop()._id;

        query = `INSERT INTO ${tableName} (_id, _owner_id) VALUES ($1, $2)`;
        await client.query(query, [id, ownerId]);
        await client.query('COMMIT;');

    } catch (err) {
        await client.query('ROLLBACK;');
        return null;

    } finally {
        client.release();
    }
    return id;
}

// -- Not used --
// export const selectCategory = async (id: number): Promise<Category | null> => {
//     const query = `SELECT * FROM _category WHERE _id = $1;`;
//     const res = await executeQuery(query, [id]);
//     if (res && res.rowCount === 1) {
//         const c = res.rows.pop();
//         return new Category(c._id, c._name);
//     }
//     return null;
// }

export const selectCategories = async (
    authUser: User, kind: 'user' | 'group', ownerId: number): Promise<Category[] | null> => {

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

    const tableName = kind === 'user' ? '_user_category' : '_group_category';
    const query = `
        SELECT c._id, c._name
        FROM ${tableName} AS k
            JOIN _category AS c ON k._id = c._id
        WHERE k._owner_id = $1 ;
    `;
    const res = await executeQuery(query, [ownerId]);
    if (res) {
        return res.rows.map(c => new Category(c._id, c._name));
    }
    return null;
}

export const updateCategory = async(authUser: User, c: Category): Promise<boolean | null> => {
    const authQuery = `
        SELECT 1
        FROM _category c
            LEFT JOIN _user_category uc ON c._id = uc._id
            LEFT JOIN _group_category gc ON c._id = gc._id
            LEFT JOIN _group g ON gc._owner_id = g._id
        WHERE c._id = $1
            AND (
                uc._owner_id = $2
                OR (g._owner_id = $2
                    OR EXISTS (
                        SELECT 1 FROM _member_of m
                        WHERE m._group_id = g._id AND m._user_id = $2
                    )
            ))
        LIMIT 1;
    `;

    const authResult = await executeQuery(authQuery, [c.id, authUser.id])
    if (!authResult || authResult.rowCount === 0) {
        return null;
    }

    const query = `
        UPDATE _category
        SET _name = $2
        WHERE _id = $1;
    `;
    const res = await executeQuery(query, [c.id, c.name]);
    if (res) {
        if (res.rowCount === 1) {
            return true;
        } else {
            return false;
        }
    }
    return null;
}

export const deleteCategory = async(authUser: User, id: number): Promise<boolean | null> => {
    const authQuery = `
        SELECT 1
        FROM _category c
            LEFT JOIN _user_category uc ON c._id = uc._id
            LEFT JOIN _group_category gc ON c._id = gc._id
            LEFT JOIN _group g ON gc._owner_id = g._id
        WHERE c._id = $1
            AND (
                uc._owner_id = $2
                OR (g._owner_id = $2
                    OR EXISTS (
                        SELECT 1 FROM _member_of m
                        WHERE m._group_id = g._id AND m._user_id = $2
                    )
            ))
        LIMIT 1;
    `;

    const authResult = await executeQuery(authQuery, [id, authUser.id])
    if (!authResult || authResult.rowCount === 0) {
        return null;
    }

    const query = `DELETE FROM _category WHERE _id = $1`;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}
