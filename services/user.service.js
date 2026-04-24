import db from '../db/index.js'
import { usersTable } from "../models/user.schema.js";
import { eq } from 'drizzle-orm';

export async function getUserByEmail(email) {

    const [existingUser] = await db
        .select({
            id: usersTable.id,
            firstname: usersTable.firstname,
            lastname: usersTable.lastname,
            email: usersTable.email,
            password: usersTable.password,
        })
        .from(usersTable)
        .where(eq(usersTable.email, email));

    return existingUser;
};



export async function createUser(firstname,lastname,gender,email,hashedPassword){
    const [user]=await db.insert(usersTable).values({
        firstname,
        lastname,
        gender,
        email,
        password:hashedPassword,
    }).returning({id:usersTable.id});

    return user;
};
