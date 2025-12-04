import bcrypt from 'bcrypt';

const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

const comparePassword = async (password: string, hash: string) => {
  if (!password || !hash) {
    return false;
  }
  return await bcrypt.compare(password, hash);
};

export { hashPassword, comparePassword };
