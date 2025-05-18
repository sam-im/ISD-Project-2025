import { Router, Request, Response } from 'express';
import { selectExpenses, insertExpense, updateExpense, deleteExpense, selectExpense } from '../controllers/expense_data';
import { Expense, newExpenseFromBody} from '../models/expense';
import { AuthenticatedRequest, checkSession } from '../controllers/auth';
import { isValidUuidV4 } from '../models/utils';

export class ExpenseRouter {
    router: Router;

    constructor() {
        this.router = Router();

        this.router.route('/expense/:id')
            .all(checkSession)
            .get((req, res) => { this.readExpense(req, res) })
            .put((req, res) => { this.updateExpense(req, res) })
            .delete((req, res) => { this.deleteExpense(req, res) });
        this.router.route('/expenses/:kind/:owner_id')
            .all(checkSession)
            .get((req, res) => { this.readExpenses(req, res) })
            .post((req, res) => { this.createExpense(req, res) });
    }

    createExpense(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const kind = req.params.kind;
        const ownerId = Number.parseInt(req.params.owner_id);
        const newE = newExpenseFromBody(req);

        if (!authUser
            || !newE
            || Number.isNaN(ownerId)
            || (kind !== 'user' && kind !== 'group')
        ) {
            res.status(400).send();
            return;
        }

        const prom = insertExpense(authUser, newE, kind, ownerId);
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
        const authUser = (req as AuthenticatedRequest).user;
        const kind = req.params.kind;
        const id = Number.parseInt(req.params.owner_id)

        if (!authUser
            || !(kind === 'user' || kind === 'group')
            || isNaN(id))
        {
            res.status(400).send();
            return;
        }

        const prom = selectExpenses(authUser, kind, id);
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
        const authUser = (req as AuthenticatedRequest).user;
        const id = req.params.id;

        if (!id
            || !authUser
            || !isValidUuidV4(id)
        ) {
            res.status(400).send();
            return;
        }

        const prom = selectExpense(authUser, id);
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
        const authUser = (req as AuthenticatedRequest).user;
        let e = Expense.fromReq(req);

        if (!e
            || !authUser
        ) {
            res.status(400).send();
            return;
        }

        let prom = updateExpense(authUser, e);
        prom.then(() => {
            res.status(204).send();
        }).catch(error => {
            console.log(error);
            res.status(500).send(error.toString());
        });
    }

    deleteExpense(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const id = req.params.id;

        if (!authUser
            || !id
        ) {
            res.status(400).send();
            return;
        }

        let prom = deleteExpense(authUser, id);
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
