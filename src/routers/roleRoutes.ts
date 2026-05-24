import { Router } from 'express';
import { listRoles, storeRole, removeRole } from '../controllers/roleController';

const router = Router();

router.get('/', listRoles);
router.post('/', storeRole);
router.delete('/:id', removeRole);

export default router;