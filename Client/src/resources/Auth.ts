import { IRouter } from "@aurelia/router";
import { resolve, singleton } from "aurelia";
import { User } from "../global/User";

@singleton
export class Auth {
    private router: IRouter = resolve(IRouter);
    url: string = 'http://localhost:8000/api';
    isLoggedIn: boolean;

    constructor() {
        this.isLoggedIn = this.isAuthenticated();
    }

    async authenticate(username: string, password: string) {
        const authRes = await fetch(`${this.url}/sessions`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ username: username, password: password })
        });

        if (authRes.ok) {
            const { token } = await authRes.json();
            localStorage.setItem('token', token)

            const res = await fetch(`${this.url}/user/${username}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (res.ok) {
                const user = User.fromJson(await res.json());

                this.isLoggedIn = true;
                localStorage.setItem('uid', user.id.toString());
                localStorage.setItem('uname', user.username);

                this.router.load('/');
            } else {
                this.router.load('/login');
            }
        }
    }

    isAuthenticated() {
        const token = localStorage.getItem('token');
        return token != null;
    }

    logout() {
        localStorage.clear();
        this.isLoggedIn = false;
        this.router.load('/login');
    }

    uId(): number {
        return Number.parseInt(localStorage.getItem('uid'));
    }

    uName(): string {
        return localStorage.getItem('uname');
    }
}

export const authHeader = (): string => {
    return `Bearer ${localStorage.getItem('token')}`;
}
