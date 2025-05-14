import { IRouteableComponent, Parameters } from "@aurelia/router";
import { Auth } from "../resources/Auth";
import { inject } from "aurelia";
import { GroupCtrl } from "../resources/GroupCtrl";
import { Group } from "../global/Group";
import { User } from "../global/User";
import { UserCtrl } from "../resources/UserCtrl";
import { NewCategory } from "../global/Category";
import { CategoryCtrl } from "../resources/CategoryCtrl";
import { CategoryView } from "./Categories";

@inject(Auth)
export class GroupView implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    async loading(params: Parameters) {
        this.id = params.id as number;
        this.refreshView();
    }

    id: number;
    group: Group;
    name: string;
    description: string | null;
    owner: User;
    members: User[];
    invites: User[];
    categories: CategoryView[];

    newInvite: string;
    newCategory: string;

    constructor(private auth: Auth) {}

    async refreshView() {
        this.group = await GroupCtrl.read(this.id);
        this.name = this.group.name;
        this.description = this.group.description;
        this.owner = this.group.owner;
        this.members = this.group.members;
        this.invites = this.group.invites;

        const categories = await CategoryCtrl.readAll('group', this.id);
        this.categories = categories.map(c => {
            const cat = c as CategoryView;
            cat.isUpdatable = false;
            return cat;
        });
    }
    invite() {
//        const u = UserCtrl.readWithUsername(this.newInvite);
//        GroupCtrl.invite(this.id, u.id);
//        this.newInvite = "";
        this.refreshView();
    }
    cancelInvite(invite: User) {
//        GroupCtrl.uninvite(this.id, invite.id);
        this.refreshView();
    }

    async save() {
        this.group.name = this.name;
        this.group.description = this.description;
        await GroupCtrl.update(this.group)
        this.refreshView();
    }

    removeMember() {}

    async createCategory() {
        const c: NewCategory = {
            name: this.newCategory,
        };
        await CategoryCtrl.create(c, 'group', this.group.id);
        this.newCategory = "";
        this.refreshView();
    }

    async updateCategory(c: CategoryView) {
        if (c.isUpdatable) {
            await CategoryCtrl.update(c)
            c.isUpdatable = false;
            this.refreshView();
        } else {
            c.isUpdatable = true;
        }
    }

    async deleteCategory(c: CategoryView) {
        await CategoryCtrl.delete(c);
        this.refreshView();
    }
}
