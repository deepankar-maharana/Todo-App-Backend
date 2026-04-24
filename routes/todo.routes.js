import express from 'express';
import { todoPostRequestBodySchema, getTodoQuerrySchema } from '../validation/request.validation.js';
import { ensuredAuthenticated } from '../middleware/auth.middleware.js';
import { createTodo, getTodos, deleteTodo, updateTodo } from '../services/todo.service.js';
import { todosTable } from '../models/todo.schema.js';


const router = express.Router();

router.post('/todos', ensuredAuthenticated, async (req, res) => {
    const validationResult = await todoPostRequestBodySchema.safeParseAsync(req.body);

    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format() });
    }

    const { title, description, is_completed } = validationResult.data;

    const [todo] = await createTodo(req.user.id, title, description, is_completed);

    return res.status(200).json({
        message: "todo created succesfully",
        id: todo.id,
    })

});


router.get('/todos', ensuredAuthenticated, async (req, res) => {

    const todos = await getTodos(req.user.id);

    return res.status(200).json({
        message: "todos fetched successfully",
        todos,
    })


});

router.delete('/:id', ensuredAuthenticated, async (req, res) => {
    const id = req.user.id;
    const todoId = req.params.id;

    const deletedTodo = await deleteTodo(id, todoId);

    if (!deletedTodo) {
        return res.status(404).json({
            message: "Todo not found or you are not authorized "
        });
    }
    return res.status(200).json({ delete: deletedTodo[0], message: "todo successfully deleted" });
});


router.patch('/:id', ensuredAuthenticated, async (req, res) => {
    const id = req.user.id;
    const todoId = req.params.id;
    const validationResult=await todoPostRequestBodySchema.safeParseAsync(req.body);

    if(validationResult.error){
        return res.status(400).json({error:validationResult.error.format()});
    }   

    const {title,description,is_completed}=validationResult.data;

    const updated = await updateTodo(id, todoId,title,description,is_completed);

    if (!updated) {
        return res.status(404).json({
            error: `todo not found or you are not authorized`
        });
    }

    return res.status(200).json({
        message: "todo udpdated succesfully ",
        updated: updated[0],
    })
});

export default router;
