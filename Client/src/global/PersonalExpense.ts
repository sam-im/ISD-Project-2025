import { Expense, NewExpense } from "./Expense";
import { User } from "./User";

export class PersonalExpense extends Expense {
    owner: User;  // consider removing as the backend knows the JWT
}

export interface NewPersonalExpense extends NewExpense {
    ownerId: number;  // consider removing as the backend knows the JWT
}
