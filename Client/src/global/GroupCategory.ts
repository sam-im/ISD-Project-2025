import { Category, NewCategory } from "./Category";
import { Group } from "./Group";

export class GroupCategory extends Category {
    owner: Group;
}

export interface NewGroupCategory extends NewCategory {
    ownerId: number;
}
