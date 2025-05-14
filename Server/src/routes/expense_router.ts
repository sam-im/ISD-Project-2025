import { Router, Request, Response } from 'express';
import { selectExpenses, insertExpense, updateExpense, deleteExpense, selectExpense } from '../controllers/expense_data';
import { Expense, newExpenseFromBody} from '../models/expense';

export class ExpenseRouter {
    router: Router;

    constructor() {
        this.router = Router();

        this.router.route('/expense/:id')
            .get((req, res) => { this.readExpense(req, res) })
            .put((req, res) => { this.updateExpense(req, res) })
            .delete((req, res) => { this.deleteExpense(req, res) });
        this.router.route('/expenses/:kind/:owner_id')
            .get((req, res) => { this.readExpenses(req, res) })
            .post((req, res) => { this.createExpense(req, res) });
    }

    createExpense(req: Request, res: Response) {
        const kind = req.params.kind;
        const id = Number.parseInt(req.params.owner_id);
        const newE = newExpenseFromBody(req);

        if ((kind !== 'user' && kind !== 'group')
            || Number.isNaN(id)
            || !newE
        ) {
            res.status(400).send();
            return;
        }

        const prom = insertExpense(newE, kind, id);
        prom.then(id => {
            if (id) {
                res.status(201).json(id);
                return;
            }
            res.status(409).send();
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    readExpenses(req: Request, res: Response) {
        const kind = req.params.kind;
        const id = Number.parseInt(req.params.owner_id)

        if (!(kind === 'user' || kind === 'group')
            || isNaN(id))
        {
            res.status(400).send();
            return;
        }

        const prom = selectExpenses(kind, id);
        prom.then(result => {
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    readExpense(req: Request, res: Response) {
        const id = req.params.id;
        if (!id) {
            res.status(400).send();
            return;
        }

        const prom = selectExpense(id);
        prom.then(result => {
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    updateExpense(req: Request, res: Response) {
        let e = Expense.fromReq(req);

        if (!e) {
            res.status(400).send();
            return;
        }

        let prom = updateExpense(e);
        prom.then(() => {
            res.status(204).send();
        }).catch(error => {
            console.log(error);
            res.status(500).send(error.toString());
        });
    }

    deleteExpense(req: Request, res: Response) {
        const id = req.params.id;
        if (!id) {
            res.status(400).send();
            return;
        }

        let prom = deleteExpense(id);
        prom.then(result => {
            if (result) {
                res.status(200).send();
            } else {
                res.status(404).send();
            }
        }).catch(error => {
            console.log(error);
            res.status(500).send(error.toString());
        });
    }
}

export default new ExpenseRouter().router;
