import { Router } from 'express';
import taskController from '../controllers/task.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { createTaskValidator, updateTaskValidator } from '../validators/task.validators';

const router = Router();

router.use(authenticate);

router.get('/', taskController.getTasks.bind(taskController));
router.post('/', createTaskValidator, validate, taskController.createTask.bind(taskController));
router.get('/:id', taskController.getTask.bind(taskController));
router.patch('/:id', updateTaskValidator, validate, taskController.updateTask.bind(taskController));
router.delete('/:id', taskController.deleteTask.bind(taskController));
router.patch('/:id/toggle', taskController.toggleTask.bind(taskController));

export default router;
