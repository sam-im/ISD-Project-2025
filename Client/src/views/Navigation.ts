import { Auth } from "../resources/Auth";
import { inject } from "aurelia";

@inject(Auth)
export class Navigation {
    isLoggedIn: boolean
    constructor(private auth: Auth) {

    }

    logout() {
        this.auth.logout();
    }
}
