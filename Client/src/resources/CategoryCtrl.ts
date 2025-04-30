import { Category, NewCategory } from "../global/Category";

export class CategoryCtrl {
    static categories: Category[] = [
        { id: 1, name: "cat one", kind: "user", ownerId: 1 },
        { id: 2, name: "cat two", kind: "user", ownerId: 1 },
        { id: 3, name: "cat three", kind: "user", ownerId: 1 },
        { id: 4, name: "cat four", kind: "user", ownerId: 1 },
        { id: 6, name: "cat one (group)", kind: "group", ownerId: 1 },
        { id: 5, name: "cat two (group)", kind: "group", ownerId: 2 }
    ];

    static nextId: number = 0;

    static read(id: number): Category {
        return this.categories.find((c) => c.id === id)
    }

    static readAll(kind: "user" | "group", ownerId: number): Category[] {
        return this.categories.filter(c => c.kind == kind && c.ownerId == ownerId);
    }

    static create(c: NewCategory) {
        this.nextId = this.nextId + 1;
        const cat: Category = {
            id: this.nextId,
            name: c.name,
            kind: c.kind,
            ownerId: c.ownerId,
        };
        this.categories.push(cat);
    }

    static update(c: Category) {
        const i = this.categories.find(ca => ca.id === c.id);
        this.categories[i] = c;
    }

    static delete(c: Category) {
        this.categories = this.categories.filter(ca => ca.id != c.id);
    }
}
