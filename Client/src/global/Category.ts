export class Category {
    id: number;
    name: string;
    kind: "user" | "group";
    ownerId: number;
}

export type NewCategory = Omit<Category, 'id'>;
