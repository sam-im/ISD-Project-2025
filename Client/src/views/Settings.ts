import { IRouteableComponent } from "@aurelia/router";
import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { Currency } from "../global/Currency";
import { UserCtrl } from "../resources/UserCtrl";
import { User } from "../global/User";
import { CurrencyCtrl } from "../resources/CurrencyCtrl";

@inject(Auth)
export class Settings implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    async loading() {
        await this.refreshView();
    }

    user: User;
    selectedCurrency: Currency = null;
    currencies: Currency[];

    constructor(private auth: Auth) {}

    async refreshView() {
        this.currencies = await CurrencyCtrl.readAll();
        this.user = await UserCtrl.read(this.auth.user.username);
        const userCurrency = this.user.prefCurrency;
        this.selectedCurrency = this.currencies.find(c => c.id === userCurrency?.id) ?? null;
        console.log(this.user);
    }

    async update() {
        this.user.prefCurrency = this.selectedCurrency;
        await UserCtrl.update(this.user);
        this.refreshView();
    }
}
