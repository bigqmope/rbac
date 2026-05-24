import express from 'express';
import 'dotenv/config';
import path from 'path';
import userRoutes from './routers/userRoutes';
import roleRoutes from './routers/roleRoutes';
import permissionRoutes from './routers/permissionRoutes';

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Simulasi user sudah login sebagai admin (id=1, role_id=1)
app.use((req: any, res, next) => {
  req.user = { id: 1, role_id: 1 };
  next();
});

// Route utama → langsung redirect ke /users
app.get('/', (req, res) => {
  res.redirect('/users');
});

app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/permissions', permissionRoutes);

// Route delete via POST
app.post('/users/:id/delete', async (req: any, res) => {
  const { deleteUser } = await import('./models/userModel');
  await deleteUser(parseInt(req.params.id));
  res.redirect('/users');
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});