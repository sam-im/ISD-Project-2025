import { Currency } from "../models/currency";
import { Group, NewGroup } from "../models/group";
import { User } from "../models/user";
import { executeQuery } from "./utils";

export const insertGroup = async (authUser: User, g: NewGroup, ownerId: number): Promise<number | null> => {
    // SAFETY: we insert the group to `ownerId` therefor
    // checking if the real user is the same as the `ownerId` will suffice
    if (authUser.id !== ownerId) {
        return null;
    }

    const query = `
        INSERT INTO _group (_name, _desc, _owner_id)
        VALUES ($1, $2, $3)
        RETURNING _id;
    `;
    const res = await executeQuery(query, [g.name, g.description, ownerId]);
    if (res && res.rowCount === 1) {
        return res.rows.pop()._id;
    }
    return null;
}

export const selectGroup = async (authUser: User, groupId: number): Promise<Group | null> => {
    // SAFETY: This, and other similar queries, will return `1` if and only if
    // the `authUser` is either the owner or a member of the group with `groupId`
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
    const authResult = await executeQuery(authQuery, [groupId, authUser.id]);
    if (!authResult || authResult.rowCount === 0) {
        return null;
    }

    const query = `
        SELECT  g._id, g._name, g._desc,
                (
                    SELECT JSON_BUILD_OBJECT(
                        '_id', u._id,
                        '_username', u._username,
                        '_currency', u._currency_id
                    )
                    FROM _user AS u
                    WHERE u._id = g._owner_id
                ) AS _owner,
                (
                    SELECT JSON_AGG(
                        JSON_BUILD_OBJECT(
                            '_id', u._id,
                            '_username', u._username
                        )
                    ) FROM _member_of AS mo
                    JOIN _user AS u ON mo._user_id = u._id
                    WHERE mo._group_id = g._id
                ) AS _members,
                (
                    SELECT JSON_AGG(
                        JSON_BUILD_OBJECT(
                            '_id', u._id,
                            '_username', u._username,
                            '_currency_id', u._currency_id
                        )
                    ) FROM _invites AS i
                    JOIN _user AS u ON i._user_id = u._id
                    WHERE i._group_id = g._id
                ) AS _invites
        FROM _group AS g
        WHERE g._id = $1;
    `;
    const res = await executeQuery(query, [groupId]);
    if (res && res.rowCount === 1) {
        const r = res.rows.pop();
        const owner = new User(
            r._owner._id,
            r._owner._username,
            r._owner._currency_id ? new Currency(
                r._owner._currency_id,
                r._owner._currency_code,
                r._owner._currency_name,
            ) : null
        );
        const members = r.members ? r._members.map(
            (i: any) => new User(
                i._id,
                i._username,
                i._currency_id ? new Currency(
                    i._currency_id,
                    i._currency_code,
                    i._currency_name,
                ) : null
            )) : [];
        const invites = r.members ? r._invites.map(
            (i: any) => new User(
                i._id,
                i._username,
                i._currency_id ? new Currency(
                    i._currency_id,
                    i._currency_code,
                    i._currency_name
                ) : null
            )) : [];

        return new Group(r._id, r._name, r._description, owner, members, invites);
    }
    return null;
};

export const selectGroups = async (authUser: User, userId: number): Promise<Group[] | null> => {
    // SAFETY: we already only query results for the `userId`
    // therefor checking their equalities suffice
    if (authUser.id !== userId) {
        return null;
    }

    const query = `
        SELECT
            g._id,
            g._name,
            g._desc,

            -- Owner info
            (
                SELECT JSON_BUILD_OBJECT(
                    '_id', u._id,
                    '_username', u._username,
                    '_currency_id', u._currency_id,
                    '_currency_code', c._code,
                    '_currency_name', c._name
                )
                FROM _user AS u
                    LEFT JOIN _currency AS c ON u._currency_id = c._id
                WHERE u._id = g._owner_id
            ) AS _owner,

            -- Members
            (
                SELECT JSON_AGG(
                    JSON_BUILD_OBJECT(
                        '_id', u._id,
                        '_username', u._username,
                        '_currency_id', u._currency_id,
                        '_currency_code', c._code,
                        '_currency_name', c._name
                    )
                )
                FROM _member_of AS m
                    JOIN _user AS u ON m._user_id = u._id
                    LEFT JOIN _currency AS c ON u._currency_id = c._id
                WHERE m._group_id = g._id
            ) AS _members,

            -- Invites
            (
                SELECT JSON_AGG(
                    JSON_BUILD_OBJECT(
                        '_id', u._id,
                        '_username', u._username,
                        '_currency_id', u._currency_id,
                        '_currency_code', c._code,
                        '_currency_name', c._name
                    )
                )
                FROM _invites AS i
                    JOIN _user AS u ON i._user_id = u._id
                    LEFT JOIN _currency AS c ON u._currency_id = c._id
                WHERE i._group_id = g._id
            ) AS _invites

        FROM _group AS g

        WHERE
            g._owner_id = $1
            OR EXISTS (
                SELECT 1 FROM _member_of m WHERE m._group_id = g._id AND m._user_id = $1
            )
            OR EXISTS (
                SELECT 1 FROM _invites i WHERE i._group_id = g._id AND i._user_id = $1
            );
    `;
    const res = await executeQuery(query, [userId]);
    if (res && res.rowCount) {
        if (res.rowCount === 0) {
            return [];
        } else if (res.rowCount > 0) {
            const gs: Group[] = [];
            for(const r of res.rows) {
                const owner = new User(
                    r._owner._id,
                    r._owner._username,
                    r._owner._currency_id ? new Currency(
                        r._owner._currency_id,
                        r._owner._currency_code,
                        r._owner._currency_name,
                    ) : null
                );
                const members = r.members ? r._members.map(
                    (i: any) => new User(
                        i._id,
                        i._username,
                        i._currency_id ? new Currency(
                            i._currency_id,
                            i._currency_code,
                            i._currency_name,
                        ) : null
                    )) : [];
                const invites = r.members ? r._invites.map(
                    (i: any) => new User(
                        i._id,
                        i._username,
                        i._currency_id ? new Currency(
                            i._currency_id,
                            i._currency_code,
                            i._currency_name
                        ) : null
                    )) : [];

                gs.push(new Group(r._id, r._name, r._desc, owner, members, invites));
            }
            return gs;
        }
    }
    return null;
}

export const updateGroup = async (authUser: User, g: Group): Promise<boolean> => {
    // SAFETY: checking if the `authUser` is the owner of Group
    const query = `
        UPDATE _group g
        SET g._name = $3,
            g._desc = $4
        WHERE g._id = $1
            AND g._owner_id = $2;
    `;
    const res = await executeQuery(query, [g.id, authUser.id, g.name, g.description]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
}

export const deleteGroup = async (authUser: User, groupId: number): Promise<boolean> => {
    // SAFETY: second check if th
    const query = `
        DELETE FROM _group
        WHERE _id = $1
            AND _owner_id = $2 ;
    `;
    const res = await executeQuery(query, [groupId, authUser.id]);
    if (res && res.rowCount === 1) {
        return true;
    }
    return false;
};
