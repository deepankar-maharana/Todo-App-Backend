import { pgTable, varchar, timestamp, uuid, text } from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users', {
    id: uuid().primaryKey().defaultRandom(),

    firstname: varchar('first_name', { length: 255 }).notNull(),
    lastname: varchar('last_name', { length: 255 }),
    gender: varchar('gender', { length: 10 }).notNull(),

    email: varchar('email', { length: 255 }).notNull().unique(),
    password: text().notNull(),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at')
  .$onUpdate(() => new Date()) // ✅ FIX
  .notNull()


});
