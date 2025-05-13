import { NewUser, User } from "../models/user";
import { executeQuery } from "./utils";

export const insertUser = async (u: NewUser): Promise<number | null> => {
    const query = `
        INSERT INTO _user (
            _username, _pw_hash
        ) VALUES ($1, $2)
        RETURNING _id ;
    `;
    // TODO hash password
    const params = [u.username, u.password];
    const res = await executeQuery(query, params);
    if (res && res.rowCount === 1) {
        console.log(`new user with username: ${u.username}`);
        return res.rows.pop();
    }
    return null;
};

export const selectUser = async (username: string): Promise<User | null> => {
    const query = `
        SELECT  u._id,
                u._username,
                u._currency_id,
                c._code AS _currency_code,
                c._name AS _currency_name
        FROM _user u
            LEFT JOIN _currency c ON u._currency_id = c._id
        WHERE u._username = $1
    `;
    const res = await executeQuery(query, [username]);
    if (res && res.rowCount === 1) {
        const r = res.rows.pop();
        return {
            id: r._id,
            username: r._username,
            prefCurrency: r._currency_id ?
                {
                    id: r._currency_id,
                    code: r._currency_code,
                    name: r._currency_name
                } : null
        };
    }
    return null;
}

export const updateUser = async (u: User): Promise<boolean | null> => {
    const query = `
        UPDATE _user
        SET _currency_id = $2
        where _id = $1 ;
    `;
    const currId = u.prefCurrency ? u.prefCurrency.id : null;
    const res = await executeQuery(query, [u.id, currId]);
    if (res) {
        if (res.rowCount === 1) {
            return true;
        } else if (res.rowCount === 0) {
            return false;
        }
    }
    return null;
}
