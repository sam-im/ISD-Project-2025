import { Pool } from 'pg';
import { db_conf } from '../environments/env';

class DataAccess {
    private static instance: Pool;

    private constructor() {}

    static getInstance(): Pool {
        if (!DataAccess.instance) {
            console.log('Database pool created.')
            DataAccess.instance = new Pool(db_conf);
        }
        return DataAccess.instance;
    }
}

export default DataAccess.getInstance();
