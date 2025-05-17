import { Request, Response, Router } from "express";
import { newUserFromBody } from "../models/user";
import { newSession } from "../controllers/auth";

export class SessionRouter {
    router: Router;

    constructor() {
        this.router = Router();
        this.router.route('/sessions')
            .post((req, res) => this.createSession(req, res));
    }

    createSession(req: Request, res: Response) {
        const creds = newUserFromBody(req);

        if(!creds) {
            res.status(400).send();
            return;
        }

        const prom = newSession(creds);
        prom.then(token => {
            if (token) {
                res.status(200).json({ token });
            } else {
                res.status(401).send();
            }
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }
}

export default new SessionRouter().router;
