import { Router } from 'express';
import { listPermissions } from '../controllers/permissionController';

const router = Router();

router.get('/', listPermissions);

export default router;