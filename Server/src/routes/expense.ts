import { Router, Request, Response } from 'express';
import { getExpenses } from '../controllers/expense_data';

export class Expense {
    router: Router;

    constructor() {
        this.router = Router();
        this.init();
    }

    init() {
        this.router.route('/expenses')
            .get((req, res) => { this.readExpenses(req, res) });
        this.router.route('/expense/:id')
            .post((req, res) => { this.createExpense(req, res) })
            .put((req, res) => { this.updateExpense(req, res) })
            .delete((req, res) => { this.deleteExpense(req, res) });
    }

    readExpenses(_req: Request, res: Response) {
        getExpenses().then(r => res.json(r));
    }
    createExpense(_req: Request, _res: Response) {}
    updateExpense(_req: Request, _res: Response) {}
    deleteExpense(_req: Request, _res: Response) {}
}

export default new Expense().router;
