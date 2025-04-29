import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent } from "@aurelia/router";

@inject(Auth)
export class Login implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return '/';
        } else {
            return true;
        }
    }

    username: string;
    password: string;

    constructor(private auth: Auth) {}

    login() {
        this.auth.authenticate(this.username, this.password);
    }
}
