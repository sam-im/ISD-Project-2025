import { UserCtrl } from "../resources/UserCtrl";
import { User } from "./User";

export class GroupDTO {
    id: number;
    name: string;
    description?: string;
    ownerId: number;
    memberIds: number[];
    inviteIds: number[];
}

export type NewGroupDTO = Omit<GroupDTO, 'id' | 'ownerId' | 'memberIds' | 'inviteIds'>;

export class Group {
    id: number;
    name: string;
    description: string;
    owner: User;
    members: User[];
    invites: User[];

    static fromDTO(g: GroupDTO): Group {
        const group = new Group();
        group.id  = g.id;
        group.name = g.name;
        group.description = g.description ?? "";
        group.owner = UserCtrl.read(g.ownerId);
        group.members = g.memberIds.map(id => UserCtrl.read(id));
        group.invites = g.inviteIds.map(id => UserCtrl.read(id));
        return group;
    }
}
