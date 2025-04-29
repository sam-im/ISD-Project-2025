import { User } from "../global/User";

export class UserCtrl {
    static users: User[] = [
        { id: 1, username: "user1" },
        { id: 2, username: "user2" }
    ];

    static read(id: number): User {
        return this.users.find(u => u.id === id);
    }

    static readWithUsername(username: string): User {
        return this.users.find(u => u.username === username);
    }
}
