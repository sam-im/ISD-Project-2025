import { IRouter } from "@aurelia/router";
import { resolve, singleton } from "aurelia";
import { User } from "../global/User";

@singleton
export class Auth {
    private router: IRouter = resolve(IRouter);

    usernameField: string = "test";
    passwordField: string = "test";

    isLoggedIn: boolean = false;
    // fix after auth
    user: User = { id: 1, username: 'test', prefCurrency: null };

    constructor() {
        this.isLoggedIn = this.isAuthenticated();
    }

    userId(): number {
        return this.user.id;
    }

    isAuthenticated(): boolean {
        const jwt = localStorage.getItem("jwt");
        return jwt != null;
    }

    authenticate(username: string, password: string): boolean {
        if (this.usernameField === username && this.passwordField === password) {
            localStorage.setItem("jwt", "some jwt");
            this.isLoggedIn = true;
            this.router.load('/');
            return true;
        } else {
            this.router.load('/login');
            return false;
        }
    }

    logout() {
        localStorage.clear();
        this.isLoggedIn = false;
        this.router.load('/login');
    }
}
