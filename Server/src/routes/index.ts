import { Router, json } from 'express';
import expenseRouter from './expense_router';

class RootLevel {
    router: Router;

    constructor() {
        this.router = Router();

        this.router.use(json())
        this.router.use('/api', expenseRouter);
    }
}

export default new RootLevel().router;
