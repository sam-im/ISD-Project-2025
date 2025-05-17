import { Router, Request, Response } from "express";
import { selectRate } from "../controllers/exchangerate_data";
import { checkSession } from "../controllers/auth";

export class ExchangeRateRouter {
    router: Router;

    constructor() {
        this.router = Router();
        this.router.use(checkSession);

        this.router.route('/exchangerate/:from/:to')
            .get((req, res) => this.readRate(req, res));
    }

    readRate(req: Request, res: Response) {
        const fromId = Number.parseInt(req.params.from);
        const toId = Number.parseInt(req.params.to);

        if (Number.isNaN(fromId)
            || Number.isNaN(toId)
        ) {
            res.status(400).send();
            return;
        }

        const prom = selectRate(fromId, toId);
        prom.then(r => {
            if (r) {
                res.status(200).json(r);
                return;
            }
            res.status(404).send();
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });

    }
}
export default new ExchangeRateRouter().router;
