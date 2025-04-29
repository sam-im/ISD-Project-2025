import { inject, resolve } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent, IRouter } from "@aurelia/router";
import { Group } from "../global/Group";
import { GroupCtrl } from "../resources/group_ctrl";

@inject(Auth)
export class Groups implements IRouteableComponent {
    private router: IRouter = resolve(IRouter);

    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    groups: Group[];

    constructor(private auth: Auth) {
        const groups = GroupCtrl.readAll();
        this.groups = groups.map(g => Group.fromDTO(g));
    }

    expenses(g: Group) {
        const ownerId = g.id.toString();
        this.router.load('/expenses/group/' + ownerId);
    }

    view(g: Group) {
        const id = g.id.toString();
        this.router.load('/group/' + id);
    }
}
