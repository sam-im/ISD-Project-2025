import { Pool } from 'pg';
import { db_conf } from '../environments/env';

class DataAccess {
    pool: Pool;

    constructor() {
        this.pool = new Pool(db_conf);
    }
}
