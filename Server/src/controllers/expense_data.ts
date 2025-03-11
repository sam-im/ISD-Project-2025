import Pool from './data_access';
import { Expense } from '../models/expense';
import { IExpense } from '../models/i_expense';

export const getExpenses = async (): Promise<Expense[]> => {
    const client = await Pool.connect();

    const res = await client.query('SELECT * FROM expense;');
    const expenses: IExpense[] = res.rows.map(Expense.fromRow);

    client.release();
    return expenses;
}

export const insertExpense = async (date: Date | null, amount: number) => {
    const client = await Pool.connect();

    let query: string;
    let params: any[];

    if (date) {
        query = 'INSERT INTO expense (date, amount) VALUES ($1, $2);';
        params = [date, amount];
    } else {
        query = 'INSERT INTO expense (amount) VALUES ($1);';
        params = [amount];
    }
    await client.query(query, params);

    client.release();
}

export const updateExpense = async (expense: IExpense) => {
    const client = await Pool.connect();

    const query = 'UPDATE expense SET date = $1, amount = $2 WHERE id = $3;'
    const params = [expense.date, expense.amount, expense.uuid];
    await client.query(query, params);

    client.release();
}

export const deleteExpense = async (uuid: string) => {
    const client = await Pool.connect();

    const query = 'DELETE FROM expense WHERE id = ($1);';
    const params = [uuid];
    await client.query(query, params);

    client.release();
}
