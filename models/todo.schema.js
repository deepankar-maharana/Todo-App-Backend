import { pgTable, uuid, varchar, text, timestamp, boolean } from 'drizzle-orm/pg-core';
import { usersTable } from './user.schema.js';


export const todosTable = pgTable('todo', {
    id: uuid().primaryKey().defaultRandom(),

    title: varchar('title', { length: 255 }).notNull(),
    description: text(),

    is_completed: boolean().default(false),

    user_id: uuid().notNull().references(() => usersTable.id),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_At').$onUpdate(() => new Date()).notNull(),

});