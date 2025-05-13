export class Category {
    id: number;
    name: string;

    static fromJson(j: any): Category {
        return {
            id: j.id,
            name: j.name
        };
    }
}

export type NewCategory = Omit<Category, 'id'>;
