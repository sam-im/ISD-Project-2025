import { Request, Response, Router } from "express";
import { selectGroup, selectGroups, insertGroup } from "../controllers/group_data";
import { Group, newGroupFromBody } from "../models/group";

export class GroupRouter {
    router: Router;
    constructor() {
        this.router = Router();

        this.router.route('/groups/:owner_id')
            .get((req, res) => this.readGroups(req, res))
            .post((req, res) => this.createGroup(req, res));
        this.router.route('/group/:id')
            .get((req, res) => this.readGroup(req, res))
            .put((req, res) => this.updateGroup(req, res))
            .delete((req, res) => this.todo(req, res));

    }
    todo(_req: any, res: Response) {
        res.status(501).send();
    }

    createGroup(req: Request, res: Response) {
        const ng = newGroupFromBody(req);
        const ownerId = Number.parseInt(req.params.owner_id);
        if (!ng
            || Number.isNaN(ownerId)
           ) {
            res.status(400).send();
            return
        }
        const prom = insertGroup(ng, ownerId);
        prom.then(id => {
            if (id) {
                res.status(200).json(id);
            }
            res.status(409).send();
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    readGroup(req: Request, res: Response) {
        const id = Number.parseInt(req.params.id);
        if (isNaN(id)) {
            res.status(400).send();
            return;
        }

        const prom = selectGroup(id);
        prom.then(g => {
            if (g) {
                res.status(200).json(g);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    readGroups(req: Request, res: Response) {
        const { owner_id } = req.params;
        const id = Number.parseInt(owner_id);
        if (isNaN(id)) {
            res.status(400).send();
            return;
        }

        const prom = selectGroups(id);
        prom.then(groups => {
            if (groups) {
                res.status(200).json(groups);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
        });
    }

    updateGroup(_req: Request, res: Response) {
        res.status(501).send();
    }
    deleteGroup(_req: Request, res: Response) {
        res.status(501).send();
    }
}
export default new GroupRouter().router;
