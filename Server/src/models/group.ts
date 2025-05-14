import { Request } from "express";
import { newUserFromBody, User } from "./user";

export class Group {
    id: number;
    name: string;
    description: string | null;
    owner: User;
    members: User[];
    invites: User[];

    constructor(
        id: number,
        name: string,
        description: string,
        owner: User,
        members: User[],
        invites: User[]
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.owner = owner;
        this.members = members;
        this.invites = invites;
    }

    static fromReq(req: Request): Group | null {
        let {
            id,
            name,
            description,
            owner,
            members,
            invites
        } = req.body;
        owner = User.fromReq(owner);
        members = members.map((m: any) => User.fromReq(m)) ?? [];
        invites = members.map((i: any) => User.fromReq(i)) ?? [];

        if (typeof(id) === 'number' && Number.isNaN(id)
            && typeof(name) === 'string' && name.length < 64
            && typeof(description) === 'string' && description.length < 500
            && owner && members && invites
        ) {
            return new Group(id, name, description, owner, members, invites);
        }
        return null;
    }
}

export type NewGroup = Omit<Group, 'id' | 'owner' | 'members' | 'invites'>;

export const newGroupFromBody = (req: Request): NewGroup | null => {
    let {
        name,
        description,
    } = req.body;

    if (typeof(name) === 'string'
        && name.length < 64
        && (!description || (typeof(description) === 'string' && description.length < 500)))
    {
        return {
            name,
            description
        };
    }
    return null;
};
