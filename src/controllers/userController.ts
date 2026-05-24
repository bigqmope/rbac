import type { Request, Response } from 'express';
import { getAllUsers, createUser, deleteUser } from '../models/userModel';

export const listUsers = async (req: Request, res: Response) => {
  const users = await getAllUsers();
  res.render('layouts/main', {
    title: 'User Management',
    body: '../users/list',
    users,
    userRole: (req as any).user?.role_id
  });
};

export const storeUser = async (req: Request, res: Response) => {
  const { username, password, role_id } = req.body as { username: string; password: string; role_id: string };
  await createUser({ username, password, role_id: parseInt(role_id) });
  res.redirect('/users');
};

export const removeUser = async (req: Request, res: Response) => {
  await deleteUser(parseInt(req.params.id as string));
  res.redirect('/users');
};