import express from 'express';
import { loginPostRequestbodySchema, signupPostRequestBodySchema } from '../validation/request.validation.js';
import { comparePassword, hashPassword } from '../utils/hash.js';
import { createUser, getUserByEmail } from '../services/user.service.js';

import { generateToken } from '../utils/token.js';
import { ensuredAuthenticated } from '../middleware/auth.middleware.js';


const router = express.Router();

router.post('/signup', async (req, res) => {
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body);

    if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.flatten() });
    }


    const { firstname, lastname, gender, email, password } = validationResult.data;

    const existingUser = await getUserByEmail(email);

    if (existingUser) {
        return res.status(400).json({ error: `User with email ${email} already exists.` });
    };

    const hashedPassword = await hashPassword(password);

    const user = await createUser(firstname, lastname, gender, email, hashedPassword);

    return res.status(201).json({
        userId: user.id
    });

});



router.post('/login', async (req, res) => {
    const validationResult = await loginPostRequestbodySchema.safeParseAsync(req.body);

    if (validationResult.error) {
        return res.status(400).json(validationResult.error.message);
    }

    const { email, password } = validationResult.data;

    const user = await getUserByEmail(email);

    if (!user) {
        return res.status(400).json({ error: ` email ${email} is Invalid` });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
        return res.status(401).json({ error: ` the password you shared is wrong ` });
    }

    const token = await generateToken({ id: user.id });

    return res.status(200).json({ token: token });
});



router.post('/logout', ensuredAuthenticated, async (req, res) => {
    return res.status(200).json({ message: 'you are logged out' });

});

export default router;
