import User from '../models/user.model.js';

const getAllUsersRepo = async () => {
  const users = await User.findAll();
  return users;
};

const getUserByIdRepo = async (id: string) => {
  const user = await User.findByPk(id);
  return user;
};

const registerRepo = async (name: string, email: string, password: string) => {
  const user = await User.create({ name, email, password });
  return user;
};

const loginRepo = async (email: string) => {
  const user = await User.findOne({ where: { email } });
  return user;
};

const updateRepo = async (id: string, data: any) => {
  const [count, [updatedUser]] = await User.update(data, {
    where: { id },
    returning: true,
  });
  return updatedUser;
};

const deleteRepo = async (id: string) => {
  await User.destroy({ where: { id } });
};

export { registerRepo, loginRepo, updateRepo, deleteRepo, getAllUsersRepo, getUserByIdRepo };
