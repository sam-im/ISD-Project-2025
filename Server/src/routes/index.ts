import { Router } from 'express';
import expenseRouter from './expense';

class RootLevel {
    router: Router;

    constructor() {
        this.router = Router();
        this.init();
    }

    init() {
        this.router.use('/api', expenseRouter);
    }
}

export default new RootLevel().router;
