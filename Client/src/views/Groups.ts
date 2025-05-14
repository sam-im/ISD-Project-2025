import { inject, resolve } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent, IRouter } from "@aurelia/router";
import { Group, NewGroup } from "../global/Group";
import { GroupCtrl } from "../resources/GroupCtrl";

@inject(Auth)
export class Groups implements IRouteableComponent {
    private router: IRouter = resolve(IRouter);

    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    async loading() {
        await this.refreshView();
    }

    newName: string;
    newDescription: string;
    groups: Group[];

    constructor(private auth: Auth) {}

    async refreshView() {
        console.log('debug');
        this.newName = "";
        this.newDescription = "";
        const groups = await GroupCtrl.readAll(this.auth.userId()) ?? [];
        this.groups = groups.map(g => Group.fromJson(g));
    }

    async create() {
        const ng: NewGroup = { name: this.newName, description: this.newDescription };
        await GroupCtrl.create(ng, this.auth.userId());
        this.refreshView();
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
