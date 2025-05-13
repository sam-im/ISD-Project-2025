export class Currency {
    id: number;
    code: string;
    name: string;

    static fromJson(j: any): Currency {
        return {
            id: j.id,
            code: j.code,
            name: j.name
        }
    }
}
