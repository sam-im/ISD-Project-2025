import { GroupDTO } from "../global/Group";

export class GroupCtrl {
    static groups: GroupDTO[] = [
        {id: 1, name: "group one", ownerId: 1, memberIds: [2], inviteIds: []},
        {id: 2, name: "group two", ownerId: 1, memberIds: [], inviteIds: [2]},
    ];

    static readAll(): GroupDTO[] {
        return this.groups;
    }

    static read(id: number): GroupDTO {
        return this.groups.find(g => g.id == id);
    }

    static invite(id: number, userId: number) {
        this.groups.find(g => g.id == id).inviteIds.push(userId);
    }

    static uninvite(id: number, userId: number) {
        const group = this.groups.find(g => g.id == id);
        group.inviteIds = group.inviteIds.filter(id => id != userId);
    }
}
