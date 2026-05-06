import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { registerSchema, loginSchema } from '../utils/validators';
import { registerUser, loginUser } from '../services/auth.service';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-me';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        data: null,
        error: parsed.error.errors.map((e) => e.message).join(', '),
      });
      return;
    }

    const user = await registerUser(parsed.data);

    res.status(201).json({
      success: true,
      data: user,
      error: null,
    });
  } catch (error: any) {
    const statusCode = error.message === 'A user with this email already exists' ? 409 : 500;
    res.status(statusCode).json({
      success: false,
      data: null,
      error: error.message || 'Registration failed',
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        success: false,
        data: null,
        error: parsed.error.errors.map((e) => e.message).join(', '),
      });
      return;
    }

    const user = await loginUser(parsed.data);

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    });

    res.status(200).json({
      success: true,
      data: user,
      error: null,
    });
  } catch (error: any) {
    const statusCode = error.message === 'Invalid email or password' ? 401 : 500;
    res.status(statusCode).json({
      success: false,
      data: null,
      error: error.message || 'Login failed',
    });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });

  res.status(200).json({
    success: true,
    data: null,
    error: null,
  });
};
