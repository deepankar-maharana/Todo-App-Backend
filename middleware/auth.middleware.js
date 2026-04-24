import { validateUserToken } from "../utils/token.js";


export async function authenticationMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return next();
    }

    if (!authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: `you must start with Bearer` });
    }

    const token = authHeader.split(' ')[1];
//
    try {
        const payload = await validateUserToken(token);

        req.user = payload;
        next();

    } catch (error) {
        return res.status(401).json({
            error: `Invalid or Token Expired`
        });

    }
}


export function ensuredAuthenticated(req, res, next) {
    if (!req.user || !req.user.id) {
        return res.status(404).json({ error: "you must be logged in " });
    }
    next();
}