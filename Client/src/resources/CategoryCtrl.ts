import { Category, NewCategory } from "../global/Category";
import { authHeader } from "./Auth";

export class CategoryCtrl {
    static url: string = 'http://localhost:8000/api';

    static async create(c: NewCategory, kind: 'user' | 'group', ownerId: number) {
        await fetch(`${this.url}/categories/${kind}/${ownerId}`, {
            method: 'POST',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(c)
        });
    }

    static async readAll(kind: 'user' | 'group', ownerId: number): Promise<Category[]> {
        const res = await fetch(`${this.url}/categories/${kind}/${ownerId}`, {
            headers: { 'Authorization': authHeader() }
        });
        if (res.ok) {
            const data = await res.json();
            return data.map((c: any) => Category.fromJson(c))
        }
        console.log('error: fetch failed while reading category data');
        return [];
    }

    static async update(c: Category) {
        await fetch(`${this.url}/category/${c.id}`, {
            method: 'PUT',
            headers: {
                'Authorization': authHeader(),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(c)
        });
    }

    static async delete(c: Category) {
        await fetch(`${this.url}/category/${c.id}`, {
            method: 'DELETE',
            headers: { 'Authorization': authHeader() }
        });
    }
}
