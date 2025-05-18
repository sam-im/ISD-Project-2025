import { Request, Response, Router } from "express";
import { selectCurrencies, selectCurrency } from "../controllers/currency_data";
import { checkSession } from "../controllers/auth";

export class CurrencyRouter {
    router: Router;

    constructor() {
        this.router = Router();

        this.router.route('/currencies')
            .all(checkSession)
            .get((req, res) => this.readCurrencies(req, res));
        this.router.route('/currency/:id')
            .all(checkSession)
            .get((req, res) => this.readCurrency(req, res));
    }

    readCurrency(req: Request, res: Response) {
        const id = Number.parseInt(req.params.id);
        if (Number.isNaN(id)) {
            res.status(400).send();
            return;
        }

        const prom = selectCurrency(id);
        prom.then(c => {
            if (c) {
                res.status(200).json(c);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    readCurrencies(_req: Request, res: Response) {
        const prom = selectCurrencies();
        prom.then(cs => {
            if (cs) {
                res.status(200).json(cs);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }
}
export default new CurrencyRouter().router;
