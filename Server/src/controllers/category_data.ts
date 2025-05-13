import { Category, NewCategory } from "../models/category";
import { executeQuery } from "./utils";
import Pool from './data_access';

export const insertCategory = async (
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

export const selectCategory = async (id: number): Promise<Category | null> => {
    const query = `SELECT * FROM _category WHERE _id = $1;`;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        const c = res.rows.pop();
        return new Category(c._id, c._name);
    }
    return null;
}

export const selectCategories = async (kind: 'user' | 'group', ownerId: number): Promise<Category[] | null> => {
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

export const updateCategory = async(c: Category): Promise<boolean> => {
    const query = `
        UPDATE _category
        SET _name = $2
        WHERE _id = $1;
    `;
    const res = await executeQuery(query, [c.id, c.name]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}

export const deleteCategory = async(id: number): Promise<boolean> => {
    const query = `DELETE FROM _category WHERE _id = $1`;
    const res = await executeQuery(query, [id]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}
