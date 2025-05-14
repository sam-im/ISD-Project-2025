import { Router, Request, Response } from 'express';
import { newUserFromBody, User } from '../models/user';
import { selectUser, insertUser, updateUser } from '../controllers/user_data';

export class UserRouter {
    router: Router;

    constructor() {
        this.router = Router();
        this.router.route('/users')
            .post((req, res) => { this.createUser(req, res) });
        this.router.route('/user/:username')
            .get((req, res) => this.readUser(req, res))
            .put((req, res) => this.updateUser(req, res));
    }

    createUser(req: Request, res: Response) {
        const newU = newUserFromBody(req);

        if (!newU) {
            res.status(400).send();
            return;
        }

        const prom = insertUser(newU);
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

    readUser(req: Request, res: Response) {
        const username = req.params.username;

        if (!username
            || !(typeof(username) === 'string')
            || username.length > 32)
        {
            res.status(400).send();
            return;
        }

        const prom = selectUser(username);
        prom.then(u => {
            if (u) {
                res.status(200).json(u);
            }
            res.status(404).send();
        }).catch(err => {
            console.log(err);
            res.status(500).send()
        });
    }
    updateUser(req: Request, res: Response) {
        const uname = req.params.username;
        const u = User.fromReq(req);
        console.log(uname);
        console.log(u);

        if (!u
            || u.username !== uname
        ) {
            res.status(400).send();
            return;
        }

        const prom = updateUser(u);
        prom.then(() => {
            res.status(200).send();
        }).catch(err => {
            console.log(err);
            res.status(500).send();
        });
    }


}

export default new UserRouter().router;
