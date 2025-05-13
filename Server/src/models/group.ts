import { Request } from "express";
import { User } from "./user";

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
