import { Request, Response, Router } from "express";
import { deleteCategory, insertCategory, selectCategories, updateCategory } from "../controllers/category_data";
import { Category, newCatFromBody } from "../models/category";

export class CategoryRouter {
    router: Router;

    constructor() {
        this.router = Router();

        this.router.route('/category/:id')
            .get((req, res) => { this.todo(req, res) })  // consider removing
            .put((req, res) => { this.updateCategory(req, res) })
            .delete((req, res) => { this.deleteCategory(req, res) });
        this.router.route('/categories/:kind/:owner_id')
            .get((req, res) => { this.readCategories(req, res) })
            .post((req, res) => { this.createCategory(req, res) });
    }

    todo(_req: any, res: Response) {
        console.log('not implemented router handler');
        res.status(501).send();
    }

    createCategory(req: Request, res: Response) {
        const kind = req.params.kind;
        const id = Number.parseInt(req.params.owner_id);
        const nc = newCatFromBody(req);

        if (!nc
            || Number.isNaN(id)
            || (kind !== 'user' && kind !== 'group')
        ) {
            res.status(400).send();
            return;
        }

        const prom = insertCategory(nc, kind, id);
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
        const kind = req.params.kind;
        const id = Number.parseInt(req.params.owner_id);

        if (Number.isNaN(id)
            || !(kind === 'user' || kind === 'group')
        ) {
            res.status(400).send();
            return;
        }

        const prom = selectCategories(kind, id);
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
        let c = Category.fromReq(req);

        if (!c) {
            res.status(400).send();
            return;
        }

        let prom = updateCategory(c);
        prom.then(() => {
            res.status(204).send();
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    deleteCategory(req: Request, res: Response) {
        const id = Number.parseInt(req.params.owner_id);
        if (Number.isNaN(id)) {
            res.status(400).send();
            return;
        }

        let prom = deleteCategory(id);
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
