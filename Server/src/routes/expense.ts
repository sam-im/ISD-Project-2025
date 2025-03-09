import { Router } from 'express';

class Expense {
    router: Router;

    constructor() {
        this.router = Router();
        this.init();
    }

    init() {
        this.router.route('/expenses')
            .get((_req, _res) => { this.getExpenses() });
        this.router.route('/expense/:id')
            .post((_req, _res) => { this.createExpense() })
            .put((_req, _res) => { this.updateExpense() })
            .delete((_req, _res) => { this.deleteExpense() });

    }

    getExpenses() {}
    createExpense() {}
    updateExpense() {}
    deleteExpense() {}
}

export default new Expense().router;
