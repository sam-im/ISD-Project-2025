import { User } from "./User";

export class Group {
    id: number;
    name: string;
    owner: User;
    desc?: string;
    members?: User[];
    invites?: User[];
}

export class NewGroup {
    name: string;
    description?: string;
}
