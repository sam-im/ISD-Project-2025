import { NewUser, User } from "../global/User";
import { authHeader } from "./Auth";

export class UserCtrl {
    static url: string = 'http://localhost:8000/api';

    static async createUser(newUser: NewUser): Promise<boolean> {
        const res = await fetch(`${this.url}/users`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newUser)
        });
        return res.ok;
    }

    static async read(username: string): Promise<User | null> {
        const res = await fetch(`${this.url}/user/${username}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            return User.fromJson(await res.json());
        }
        return null;
    }

    static async update(u: User): Promise<void> {
        await fetch(`${this.url}/user/${u.username}`, {
            method: 'PUT',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(u)
        });
    }
}
