import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent, IRouter } from "@aurelia/router";
import { NewUser } from "../global/User";
import { UserCtrl } from "../resources/UserCtrl";

@inject(Auth, IRouter)
export class Register implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return '/';
        } else {
            return true;
        }
    }

    usernameField: string;
    passwordField: string;

    constructor(
        private auth: Auth,
        private readonly router: IRouter
    ) {}

    async register() {
        const newUser: NewUser = {
            username: this.usernameField,
            password: this.passwordField,
        };
        const res = await UserCtrl.createUser(newUser);
        if (res && res === true) {
            this.router.load('/login');
        } else {
            this.router.load('/register');
        }
    }
}
