
import db from '../db/index.js';
import { todosTable } from '../models/todo.schema.js'
import { eq, and } from 'drizzle-orm';

export async function createTodo(user_id, title, description, is_completed) {

    const [todo] = await db
        .insert(todosTable)
        .values({
            title,
            description,
            is_completed: is_completed ?? false,
            user_id,
        }).returning({
            id: todosTable.id,
            user_id: todosTable.user_id,
        });
    return [todo];
};


export async function getTodos(user_id) {
    const todos = await db
        .select()
        .from(todosTable)
        .where(eq(todosTable.user_id, user_id));

    return todos;
};

export async function deleteTodo(id, todoId) {
    const deleted = await db.
        delete(todosTable)
        .where(and(eq(todosTable.user_id, id), eq(todosTable.id, todoId)))
        .returning({
            id: todosTable.id,
            title: todosTable.title
        })

    return deleted;
};


export async function updateTodo(id, todoId, title, description, is_completed) {
    const updated = await db.
        update(todosTable)
        .set({
            title: title,
            description: description,
            is_completed: is_completed,
        })
        .where(and(eq(todosTable.user_id, id), eq(todosTable.id, todoId)))
        .returning({
            id: todosTable.id,
            title: todosTable.title,
            description: todosTable.description,
            is_completed: todosTable.is_completed,
        })
    return updated;
}