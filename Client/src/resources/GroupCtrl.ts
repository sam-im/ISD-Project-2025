import { Group, NewGroup } from "../global/Group";
import { authHeader } from "./Auth";

export class GroupCtrl {
    static url: string = 'http://localhost:8000/api';

    static async create(ng: NewGroup, ownerId: number) {
        await fetch(`${this.url}/groups/${ownerId}`, {
            method: 'POST',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(ng)
        });
    }

    static async readAll(ownerId: number): Promise<Group[]> {
        const res = await fetch(`${this.url}/groups/${ownerId}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            const data = await res.json();
            return data.map((g: any) => Group.fromJson(g));
        }
    }


    static async read(id: number): Promise<Group | null> {
        const res = await fetch(`${this.url}/group/${id}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            const data = await res.json();
            return Group.fromJson(data);
        }
        return null;
    }

    static async update(g: Group) {
        await fetch(`${this.url}/group/${g.id}`, {
            method: 'PUT',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(g)
        });
    }

    static invite(id: number, userId: number) {
    }

    static uninvite(id: number, userId: number) {
    }

}
