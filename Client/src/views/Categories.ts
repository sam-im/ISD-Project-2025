import { Category, NewCategory } from "../global/Category";
import { CategoryCtrl } from "../resources/category_ctrl";
import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent } from "@aurelia/router";

export interface CategoryView extends Category {
    isUpdatable: boolean;
}

@inject(Auth)
export class Categories implements IRouteableComponent {
    canLoad() {
        if (this.auth.isAuthenticated()) {
            return true;
        } else { return '/login'; }
    }

    kind: "user" | "group" = "user";
    ownerId: number = 1;

    newName: string;
    categories: CategoryView[];

    constructor(private auth: Auth) {
        this.newName = "";
        this.refreshView();
    }

    refreshView() {
        const data = CategoryCtrl.readAll(this.kind, this.ownerId);
        this.categories = data.map(c => {
            const cat = c as CategoryView;
            cat.isUpdatable = false;
            return cat;
        });
    }

    create() {
        const c: NewCategory = {
            name: this.newName,
            kind: this.kind as "user" | "group",
            ownerId: this.ownerId
        };
        this.newName = "";
        CategoryCtrl.create(c);
        this.refreshView();
    }

    update(c: CategoryView) {
        if (c.isUpdatable) {
            CategoryCtrl.update(c)
            c.isUpdatable = false;
            this.refreshView();
        } else {
            c.isUpdatable = true;
        }
    }

    delete(c: CategoryView) {
        CategoryCtrl.delete(c);
        this.refreshView();
    }
}
