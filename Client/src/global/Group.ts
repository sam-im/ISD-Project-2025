import { User } from "./User";

export class Group {
    id: number;
    name: string;
    description: string;
    owner: User;
    members: User[];
    invites: User[];

    static fromJson(j: any): Group {
        const g = new Group();
        g.id  = j.id;
        g.name = j.name;
        g.description = j.description ?? "";
        g.owner = User.fromJson(j.owner);
        g.members = j.members.map((m: any) => User.fromJson(m));
        g.invites = j.invites.map((i: any) => User.fromJson(i));
        return g;
    }
}
export type NewGroup = Omit<Group, 'id' | 'owner' | 'members' | 'invites'>;
