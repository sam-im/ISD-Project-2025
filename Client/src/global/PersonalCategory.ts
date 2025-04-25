import { Category, NewCategory } from "./Category";
import { User } from "./User";

export class PersonalCategory extends Category {
    owner: User;  // consider removing as the backend knows the JWT
}

export interface NewPersonalCategory extends NewCategory {
    ownerId: number;  // consider removing as the backend knows the JWT
}
