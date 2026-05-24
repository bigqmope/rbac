import type { Request, Response } from 'express';
import { getAllRoles, createRole, deleteRole } from '../models/roleModel';

export const listRoles = async (req: Request, res: Response) => {
  const roles = await getAllRoles();
  res.render('layouts/main', {
    title: 'Role Management',
    body: '../roles/list',
    roles
  });
};

export const storeRole = async (req: Request, res: Response) => {
  const { name } = req.body as { name: string };
  await createRole({ name });
  res.redirect('/roles');
};

export const removeRole = async (req: Request, res: Response) => {
  await deleteRole(parseInt(req.params.id as string));
  res.redirect('/roles');
};