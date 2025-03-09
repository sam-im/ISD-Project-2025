import { Router } from 'express';
import expenseRouter from './expense';

class RootLevel {
    router: Router;

    constructor() {
        this.router = Router();
        this.init_routers();
    }

    init_routers() {
        this.router.use('/api', expenseRouter);
    }
}

export default new RootLevel().router;
