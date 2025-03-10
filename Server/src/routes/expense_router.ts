import { Router, Request, Response } from 'express';
import { getExpenses, insertExpense, updateExpense, deleteExpense } from '../controllers/expense_data';
import { IExpense } from '../models/i_expense';
import { Expense } from '../models/expense';

export class ExpenseRouter {
    router: Router;

    constructor() {
        this.router = Router();

        this.router.route('/expenses')
            .get((req, res) => { this.readExpenses(req, res) })
            .post((req, res) => { this.createExpense(req, res) });
        this.router.route('/expenses/:id')
            .put((req, res) => { this.updateExpense(req, res) })
            .delete((req, res) => { this.deleteExpense(req, res) });
    }

    readExpenses(_req: Request, res: Response) {
        let prom = getExpenses();
        prom.then(result => {
            res.status(200).json(result);
        }).catch(error => {
            console.log(error);
            res.status(500).send();
        });
    }

    createExpense(req: Request, res: Response) {
        const { amount, currency, date } = req.body;

        // TODO validation

        let prom = insertExpense(amount, currency, date);
        prom.then(() => {
            res.status(201).send();
        }).catch(err => {
            console.log(err);
            res.status(401).send(err.toString());
        });
    }

    updateExpense(req: Request, res: Response) {
        const uuid = req.params.id;
        const { amount, currency, date } = req.body;

        let expense: IExpense = new Expense(uuid, amount, currency, date);

        let prom = updateExpense(expense);
        prom.then(() => {
            res.status(204).send();
        }).catch(error => {
            console.log(error);
            res.status(400).send(error.toString());
        });
    }

    deleteExpense(req: Request, res: Response) {
        const uuid = req.params.id;
        let prom = deleteExpense(uuid);
        prom.then(() => {
            res.status(201).send();
        }).catch(error => {
            console.log(error);
            res.status(400).send(error.toString());
        });
    }
}

export default new ExpenseRouter().router;
