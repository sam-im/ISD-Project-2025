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

export const insertExpense = async (amount: number, currency: string, date: string) => {
    const client = await Pool.connect();

    const query = 'INSERT INTO expense (amount, currency, date) VALUES ($1, $2, $3);';
    const params = [amount, currency, date];
    await client.query(query, params);

    client.release();
}

export const updateExpense = async (expense: IExpense) => {
    const client = await Pool.connect();

    const query = 'UPDATE expense SET amount = $1, currency = $2, date = $3 WHERE uuid = $4;'
    const params = [expense.amount, expense.currency, expense.date, expense.uuid];
    await client.query(query, params);

    client.release();
}

export const deleteExpense = async (uuid: string) => {
    const client = await Pool.connect();

    const query = 'DELETE FROM expense WHERE uuid = ($1);';
    const params = [uuid];
    await client.query(query, params);

    client.release();
}
