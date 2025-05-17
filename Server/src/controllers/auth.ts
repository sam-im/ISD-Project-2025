import { NextFunction, Request, Response } from "express"
import { JwtPayload, sign, verify } from "jsonwebtoken";
import { server_conf } from "../environments/env";
import { NewUser, User } from "../models/user";
import { selectUser, selectUserHash } from "./user_data";
import { compare } from "bcrypt";

// Custom request type that includes the authenticated `User`
// Usage: `const authUser = (res as AuthenticatedRequest).user;`
export interface AuthenticatedRequest extends Request {
    user: User;
}

// Middleware for JWT
export const checkSession = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(401).send();
            return;
        }

        const token = authHeader.split(" ")[1];
        const decoded = verify(token, server_conf.jwt_secret) as JwtPayload;

        const uname = decoded.username;
        if (!uname) {
            res.status(400).send();
            return;
        }

        const user = await selectUser(uname);
        if (user) {
            (req as AuthenticatedRequest).user = user;
            next();
        } else {
            res.status(500).send();
        }

    } catch (err) {
        console.log(err);
        res.status(500).send();
    }
}

export const newSession = async (creds: NewUser): Promise<string | null> => {
    try {
        const user = await selectUser(creds.username);
        const dbHash = await selectUserHash(creds.username);

        if (user && dbHash) {
            const match = await compare(creds.password, dbHash);

            if (match === true) {
                const token = sign(
                    {
                        id: user.id,
                        username: user.username,
                        prefCurrency: user.prefCurrency
                    },
                    server_conf.jwt_secret,
                    {
                        expiresIn: '7 days'
                    }
                );
                return token;
            }
        }
    } catch (err) {
        console.log(err);
    }
    return null;
}
