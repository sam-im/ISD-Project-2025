import { Request, Response, Router } from "express";
import { newReceiptfromBody } from "../models/receipt";
import { insertReceipt, deleteReceipt, selectReceiptFile } from "../controllers/receipt_data";
import { isValidUuidV4 as isValidUuidV4 } from "../models/utils";
import { AuthenticatedRequest, checkSession } from "../controllers/auth";

export class ReceiptRouter {
    router: Router;

    constructor() {
        this.router = Router();
        this.router.use(checkSession);

        this.router.route('/receipt/:id')
            .get((req, res) => this.readReceiptFile(req, res))
            .delete((req, res) => this.deleteReceipt(req, res));

        this.router.route('/expense/:id/receipts/')
            .post((req, res) => this.createReceipt(req, res));
    }

    createReceipt(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const eId = Number.parseInt(req.params.id);
        const nreceipt = newReceiptfromBody(req);

        if (!authUser
            || !eId
            || !nreceipt
        ) {
            res.status(400).send();
            return;
        }

        const prom = insertReceipt(authUser, nreceipt, eId);
        prom.then(id => {
            if(id) {
                res.status(201).json(id);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    readReceiptFile(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const rId = req.params.id;

        if (!authUser
            || !isValidUuidV4(rId)
        ) {
            res.status(400).send();
            return;
        }

        const prom = selectReceiptFile(authUser, rId);
        prom.then(f => {
            if(f) {
                res.status(200).json(f);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    deleteReceipt(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const id = req.params.id;

        if (!authUser
            || !isValidUuidV4(id)
        ) {
            res.status(422).send();
            return;
        }

        const prom = deleteReceipt(authUser, id);
        prom.then(result => {
            if (result) {
                res.status(200).send();
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });

    }

}
export default new ReceiptRouter().router;
