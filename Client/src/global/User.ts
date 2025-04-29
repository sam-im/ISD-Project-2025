export class User {
    id: number;
    username: string;
    prefCurrencyId?: number;
}

export type NewUser = Omit<User, 'id'> & {
    password: string;
};
