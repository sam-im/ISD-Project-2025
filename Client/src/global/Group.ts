import { UserCtrl } from "../resources/UserCtrl";
import { User } from "./User";

export class Group {
    id: number;
    name: string;
    description: string;
    owner: User;
    members: User[];
    invites: User[];

    static fromDTO(dto: GroupDTO): Group {
        const g = new Group();
        g.id  = dto.id;
        g.name = dto.name;
        g.description = dto.description ?? "";
        g.owner = User.fromDTO(UserCtrl.read(dto.ownerId));
        g.members = dto.memberIds.map(id => User.fromDTO(UserCtrl.read(id)));
        g.invites = dto.inviteIds.map(id => User.fromDTO(UserCtrl.read(id)));
        return g;
    }
}

export interface GroupDTO {
    id: number;
    name: string;
    description?: string;
    ownerId: number;
    memberIds: number[];
    inviteIds: number[];
}

export type NewGroupDTO = Omit<GroupDTO, 'id' | 'ownerId' | 'memberIds' | 'inviteIds'>;
