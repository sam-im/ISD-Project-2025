import { Request, Response, Router } from "express";
import { selectGroup, selectGroups, insertGroup, deleteGroup, updateGroup } from "../controllers/group_data";
import { Group, newGroupFromBody } from "../models/group";
import { AuthenticatedRequest, checkSession } from "../controllers/auth";

export class GroupRouter {
    router: Router;
    constructor() {
        this.router = Router();

        this.router.route('/groups/:owner_id')
            .all(checkSession)
            .get((req, res) => this.readGroups(req, res))
            .post((req, res) => this.createGroup(req, res));
        this.router.route('/group/:id')
            .all(checkSession)
            .get((req, res) => this.readGroup(req, res))
            .put((req, res) => this.updateGroup(req, res))
            .delete((req, res) => this.deleteGroup(req, res));

    }

    createGroup(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const ng = newGroupFromBody(req);
        const ownerId = Number.parseInt(req.params.owner_id);
        if (!ng
            || Number.isNaN(ownerId)
           ) {
            res.status(400).send();
            return
        }

        const prom = insertGroup(authUser, ng, ownerId);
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
        const authUser = (req as AuthenticatedRequest).user;
        const id = Number.parseInt(req.params.id);

        if (isNaN(id)) {
            res.status(400).send();
            return;
        }

        const prom = selectGroup(authUser, id);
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
        const authUser = (req as AuthenticatedRequest).user;
        const { owner_id } = req.params;
        const id = Number.parseInt(owner_id);

        if (isNaN(id)) {
            res.status(400).send();
            return;
        }

        const prom = selectGroups(authUser, id);
        prom.then(groups => {
            if (groups) {
                res.status(200).json(groups);
            } else {
                res.status(404).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }

    updateGroup(req: Request, res: Response) {
        const authUser = (req as AuthenticatedRequest).user;
        const param_id = Number.parseInt(req.params.id);
        const g = Group.fromReq(req);

        if (!authUser || !g || g.id !== param_id) {
            res.status(400).send();
            return;
        }

        const prom = updateGroup(authUser, g);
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

    deleteGroup(req: Request, res: Response) {
        const id = Number.parseInt(req.params.id);
        const authUser = (req as AuthenticatedRequest).user;

        if (Number.isNaN(id)) {
            res.status(400).send();
            return;
        }
        const prom = deleteGroup(authUser, id);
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
export default new GroupRouter().router;
