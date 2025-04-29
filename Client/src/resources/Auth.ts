import { IRouter } from "@aurelia/router";
import { observable, resolve, singleton } from "aurelia";

@singleton
export class Auth {
    private router: IRouter = resolve(IRouter);

    isLoggedIn: boolean = false;

    username: string = "test";
    password: string = "test";

    constructor() {
        this.isLoggedIn = this.isAuthenticated();
    }

    isAuthenticated(): boolean {
        const jwt = localStorage.getItem("jwt");
        return jwt != null;
    }

    authenticate(username: string, password: string): boolean {
        if (this.username === username && this.password === password) {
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
