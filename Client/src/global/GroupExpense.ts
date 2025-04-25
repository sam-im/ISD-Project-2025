import { Expense, NewExpense } from "./Expense";
import { Group } from "./Group";

export class GroupExpense extends Expense {
    owner: Group;
}

export interface NewGroupExpense extends NewExpense {
    ownerId: number;
}
