import { IRouteableComponent, Parameters } from "@aurelia/router";
import { Auth } from "../resources/Auth";
import { inject } from "aurelia";
import { GroupCtrl } from "../resources/GroupCtrl";
import { GroupDTO } from "../global/Group";
import { User, UserDTO } from "../global/User";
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

    loading(params: Parameters) {
        this.id = params.id as number;
        this.refreshView();
    }

    id: number;
    group: GroupDTO;
    name: string;
    description: string
    owner: UserDTO;
    members: UserDTO[];
    invites: UserDTO[];
    categories: CategoryView[];

    newInvite: string;
    newCategory: string;

    constructor(private auth: Auth) {}

    refreshView() {
        this.group = GroupCtrl.read(this.id);
        this.name = this.group.name;
        this.description = this.group.description;
        this.owner = UserCtrl.read(this.group.ownerId);
        this.members = this.group.memberIds.map(id => UserCtrl.read(id));
        this.invites = this.group.inviteIds.map(id => UserCtrl.read(id));

        const categories = CategoryCtrl.readAll("group", this.owner.id);
        this.categories = categories.map(c => {
            const cat = c as CategoryView;
            cat.isUpdatable = false;
            return cat;
        });
    }
    invite() {
        const u = UserCtrl.readWithUsername(this.newInvite);
        GroupCtrl.invite(this.id, u.id);
        this.newInvite = "";
        this.refreshView();
    }
    cancelInvite(invite: UserDTO) {
        GroupCtrl.uninvite(this.id, invite.id);
        this.refreshView();
    }

    save() {}

    removeMember() {}

    createCategory() {
        const c: NewCategory = {
            name: this.newCategory,
            kind: "group" as "user" | "group",
            ownerId: this.group.ownerId
        };
        CategoryCtrl.create(c);
        this.newCategory = "";
        this.refreshView();
    }

    updateCategory(c: CategoryView) {
        if (c.isUpdatable) {
            CategoryCtrl.update(c)
            c.isUpdatable = false;
            this.refreshView();
        } else {
            c.isUpdatable = true;
        }
    }

    deleteCategory(c: CategoryView) {
        CategoryCtrl.delete(c);
        this.refreshView();
    }
}
