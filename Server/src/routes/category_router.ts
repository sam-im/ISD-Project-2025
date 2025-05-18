import { Request, Response, Router } from "express";
import { deleteCategory, insertCategory, selectCategories, updateCategory } from "../controllers/category_data";
import { Category, newCatFromBody } from "../models/category";
import { AuthenticatedRequest, checkSession } from "../controllers/auth";

export class CategoryRouter {
    router: Router;

    constructor() {
        this.router = Router();

        this.router.route('/category/:id')
            .all(checkSession)
            .put((req, res) => this.updateCategory(req, res))
            .delete((req, res) => { this.deleteCategory(req, res) });
        this.router.route('/categories/:kind/:owner_id')
            .all(checkSession)
            .get((req, res) => { this.readCategories(req, res) })
            .post((req, res) => { this.createCategory(req, res) });
    }

    async createCategory(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const kind = req.params.kind;
        const id = Number.parseInt(req.params.owner_id);
        const nc = newCatFromBody(req);

        if (!authUser
            || !nc
            || Number.isNaN(id)
            || (kind !== 'user' && kind !== 'group')
        ) {
            res.status(400).send();
            return;
        }

        const prom = insertCategory(authUser, nc, kind, id);
        prom.then(c => {
            if (c) {
                res.status(201).send();
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });

    }

    readCategories(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const kind = req.params.kind;
        const id = Number.parseInt(req.params.owner_id);

        if (!authUser
            || Number.isNaN(id)
            || !(kind === 'user' || kind === 'group')
        ) {
            res.status(400).send();
            return;
        }

        const prom = selectCategories(authUser, kind, id);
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

    updateCategory(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        let c = Category.fromReq(req);

        if (!c) {
            res.status(400).send();
            return;
        }

        let prom = updateCategory(authUser, c);
        prom.then(() => {
            res.status(204).send();
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    deleteCategory(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const id = Number.parseInt(req.params.id);
        if (Number.isNaN(id)) {
            res.status(400).send();
            return;
        }

        let prom = deleteCategory(authUser, id);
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

export default new CategoryRouter().router;
