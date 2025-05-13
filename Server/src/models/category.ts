import { Request } from "express";

export class Category {
    id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    static fromReq(req: Request): Category | null {
        const idp = Number.parseInt(req.params.id);
        const id = req.body.id;
        const name = req.body.name;

        if (!isNaN(id)
            && id == idp
            && typeof(name) === 'string'
            && name.length > 3
            && name.length < 64)
        {
            return { id: id, name: name };
        }
        return null;
    }
}

export type NewCategory = Omit<Category, 'id'>;

export const newCatFromBody = (r: Request): NewCategory | null => {
    const name = r.body.name;

    if (typeof(name) === 'string'
        && (name.length < 50)) {

        return { name };
    }
    return null;
};
