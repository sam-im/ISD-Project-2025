import { UserDTO } from "../global/User";

export class UserCtrl {
    static users: UserDTO[] = [
        { id: 1, username: "user1" },
        { id: 2, username: "user2" }
    ];

    static read(id: number): UserDTO {
        return this.users.find(u => u.id === id);
    }

    static readWithUsername(username: string): UserDTO {
        return this.users.find(u => u.username === username);
    }
}
