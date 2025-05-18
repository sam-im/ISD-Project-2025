import { Router, json } from 'express';

import categoryRouter from './category_router';
import currencyRouter from './currency_router';
import exchangerateRouter from './exchangerate_router';
import expenseRouter from './expense_router';
import groupRouter from './group_router';
import receiptRouter from './receipt_router';
import userRouter from './user_router';
import sessionRouter from './session_router';

class RootLevel {
    router: Router;

    constructor() {
        this.router = Router();


        this.router.use('/api', receiptRouter);

        this.router.use(json());

        this.router.use('/api', sessionRouter);
        this.router.use('/api', categoryRouter);
        this.router.use('/api', currencyRouter);
        this.router.use('/api', exchangerateRouter);
        this.router.use('/api', expenseRouter);
        this.router.use('/api', groupRouter);
        this.router.use('/api', userRouter);
    }
}

export default new RootLevel().router;
