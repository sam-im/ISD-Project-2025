import { NewUser, User } from "../global/User";

export class UserCtrl {
    static url: string = 'http://localhost:8000/api';

    static read(id: number): User {
        return null;
    }

    static readWithUsername(username: string): User {
        return null;
    }

    static async createUser(newUser: NewUser): Promise<boolean> {
        const res = await fetch(`${this.url}/users`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newUser)
        });
        return res.ok;
    }
}
