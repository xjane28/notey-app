import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { authRequired } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { prisma } from '../lib/db';
import {
  uploadImage,
  deleteImage,
  extractPublicId,
} from '../lib/cloudinary.js';
import { env } from '../env';

export const userRouter = Router();

userRouter.post('/register', async (req, res, next) => {
  try {
    const bodySchema = z.object({
      email: z.string().email(),
      name: z.string().min(2),
      password: z.string().min(8),
    });
    const { email, name, password } = bodySchema.parse(req.body);

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) {
      return res
        .status(409)
        .json({ error: 'Email je već u uporabi', path: 'email' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, name, passwordHash },
    });

    const token = jwt.sign({ uid: user.id, email }, env.JWT_SECRET, {
      expiresIn: '7d',
    });

    // Set the token as an httpOnly cookie
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json({ user: { id: user.id, email, name } });
  } catch (err) {
    next(err);
  }
});

userRouter.post('/login', async (req, res, next) => {
  try {
    const bodySchema = z.object({
      email: z.string().email(),
      password: z.string().min(1),
    });
    const { email, password } = bodySchema.parse(req.body);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Pogrešna e-pošta ili lozinka' });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: 'Pogrešna e-pošta ili lozinka' });
    }

    const token = jwt.sign(
      { uid: user.id, email: user.email },
      env.JWT_SECRET,
      {
        expiresIn: '7d',
      }
    );

    // Set the token as an httpOnly cookie
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json({
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (err) {
    next(err);
  }
});

userRouter.post('/logout', (req, res) => {
  // Clear the auth cookie
  res.clearCookie('auth_token');
  res.json({ message: 'Logged out successfully' });
});

userRouter.get('/me', authRequired, async (req: any, res, next) => {
  try {
    const me = await prisma.user.findUnique({
      where: { id: req.user.uid },
    });
    if (!me) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({
      id: me.id,
      email: me.email,
      name: me.name,
      profilePic: me.profilePic,
    });
  } catch (err) {
    next(err);
  }
});

// Update user profile (name and profile picture)
userRouter.put(
  '/profile',
  authRequired,
  upload.single('profilePic'),
  async (req: any, res, next) => {
    try {
      const bodySchema = z.object({
        name: z.string().min(1).max(50).optional(),
        removeProfilePic: z.string().optional(), // 'true' to remove current profile pic
      });

      const { name, removeProfilePic } = bodySchema.parse(req.body);

      const user = await prisma.user.findUnique({
        where: { id: req.user.uid },
        select: { profilePic: true },
      });

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      let profilePicUrl = user.profilePic;

      // Handle profile picture removal
      if (removeProfilePic === 'true' && user.profilePic) {
        const publicId = extractPublicId(user.profilePic);
        if (publicId) {
          await deleteImage(publicId);
        }
        profilePicUrl = null;
      }

      // We have a new profile picture so we gotta upload it and delete the old one if it exists
      if (req.file) {
        if (user.profilePic) {
          const publicId = extractPublicId(user.profilePic);
          if (publicId) {
            await deleteImage(publicId);
          }
        }

        profilePicUrl = await uploadImage(req.file);
      }

      const updatedUser = await prisma.user.update({
        where: { id: req.user.uid },
        data: {
          ...(name && { name }),
          profilePic: profilePicUrl,
        },
        select: {
          id: true,
          email: true,
          name: true,
          profilePic: true,
        },
      });

      res.json(updatedUser);
    } catch (err) {
      next(err);
    }
  }
);
