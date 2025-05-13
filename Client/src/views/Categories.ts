import { Category, NewCategory } from "../global/Category";
import { CategoryCtrl } from "../resources/CategoryCtrl";
import { inject } from "aurelia";
import { Auth } from "../resources/Auth";
import { IRouteableComponent, Parameters } from "@aurelia/router";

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

    async loading(params: Parameters) {
        const kind = params.kind as string;
        const id = params.id as string;

        if (kind && id) {
            this.kind = kind as 'user' | 'group';
            this.ownerId = Number.parseInt(id);
        } else {
            this.kind = 'user';
            this.ownerId = this.auth.userId();
        }

        this.newName = "";
        this.refreshView();
    }

    kind: "user" | "group";
    ownerId: number;

    newName: string;
    categories: CategoryView[];

    constructor(private auth: Auth) {}

    refreshView() {
        const data = CategoryCtrl.readAll(this.kind, this.ownerId);
        data.then(r => {
            this.categories = r.map(c => {
                const cat = c as CategoryView;
                cat.isUpdatable = false;
                return cat;
            });
            this.categories = this.categories.sort((c1, c2) => {
                const lhs = c1.name.toLowerCase().charAt(0);
                const rhs = c2.name.toLowerCase().charAt(0);
                if (lhs > rhs) {
                    return -1;
                } else if (lhs < rhs) {
                    return 1;
                } else {
                    return 0;
                }
            });
        }).catch(err => {
            console.log(err);
        });
    }

    async create() {
        const c: NewCategory = {
            name: this.newName,
        };
        this.newName = "";
        CategoryCtrl.create(c, this.kind, this.ownerId);
        this.refreshView();
    }

    async update(c: CategoryView) {
        if (c.isUpdatable) {
            await CategoryCtrl.update(c)
            c.isUpdatable = false;
            this.refreshView();
        } else {
            c.isUpdatable = true;
        }
    }

    async delete(c: CategoryView) {
        await CategoryCtrl.delete(c);
        this.refreshView();
    }
}
