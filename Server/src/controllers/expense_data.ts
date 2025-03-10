import Pool from './data_access';
import { Expense } from '../models/expense';

export const getExpenses = async () => {
    const client = await Pool.connect();

    const res = await client.query('SELECT * FROM expense;');
    const expenses: Expense[] = res.rows.map(Expense.fromRow);

    client.release();
    return expenses;
}
