import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent } from "@aurelia/router";

@inject(Auth)
export class Login implements IRouteableComponent {
    canLoad() {
        if (this.auth.isLoggedIn) {
            return '/';
        } else {
            return true;
        }
    }

    usernameField: string;
    passwordField: string;

    constructor(private auth: Auth) {}

    async login() {
        await this.auth.authenticate(this.usernameField, this.passwordField);
    }
}
