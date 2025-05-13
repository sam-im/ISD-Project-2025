import { QueryResult } from 'pg';
import Pool from './data_access';

export const executeQuery = async (query: string, params: any[]): Promise<QueryResult | null> => {
    const client = await Pool.connect();
    try {
        const res = await client.query(query, params);
        return res;
    } catch (err) {
        console.error(err);
        return null;
    } finally {
        client.release()
    }
}
