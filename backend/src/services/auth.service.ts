import bcrypt from 'bcrypt';
import prisma from '../utils/prisma';
import { RegisterInput, LoginInput } from '../utils/validators';

const SALT_ROUNDS = 10;

export const registerUser = async (data: RegisterInput) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new Error('A user with this email already exists');
  }

  const password_hash = await bcrypt.hash(data.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password_hash,
    },
  });

  // Return user without password_hash
  const { password_hash: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

export const loginUser = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(data.password, user.password_hash);

  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  // Return user without password_hash
  const { password_hash: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};
