import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { prisma } from '../lib/db.js';

export const likesRouter = Router();

// Like a note
likesRouter.post('/:noteId', authRequired, async (req: any, res, next) => {
  try {
    const noteId = req.params.noteId;
    const userId = req.user.uid;

    const note = await prisma.note.findUnique({
      where: { id: noteId },
    });

    if (!note) {
      return res.status(404).json({ error: 'Bilješka nije pronađena' });
    }

    const existingLike = await prisma.like.findUnique({
      where: {
        userId_noteId: {
          userId,
          noteId,
        },
      },
    });

    if (existingLike) {
      return res.status(400).json({ error: 'Već vam se sviđa ova bilješka' });
    }

    const like = await prisma.like.create({
      data: {
        userId,
        noteId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            profilePic: true,
          },
        },
        note: {
          select: {
            id: true,
          },
        },
      },
    });

    const io = req.app.get('io');
    io.emit('note-liked', {
      noteId,
      like: {
        id: like.id,
        user: like.user,
        createdAt: like.createdAt,
      },
    });

    res.status(201).json(like);
  } catch (err) {
    next(err);
  }
});

// Unlike a note
likesRouter.delete('/:noteId', authRequired, async (req: any, res, next) => {
  try {
    const noteId = req.params.noteId;
    const userId = req.user.uid;

    const like = await prisma.like.findUnique({
      where: {
        userId_noteId: {
          userId,
          noteId,
        },
      },
    });

    if (!like) {
      return res
        .status(404)
        .json({ error: 'Oznaka sa sviđa mi se nije pronađena' });
    }

    await prisma.like.delete({
      where: {
        userId_noteId: {
          userId,
          noteId,
        },
      },
    });

    const io = req.app.get('io');
    io.emit('note-unliked', {
      noteId,
      userId,
    });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Get likes for a note
likesRouter.get('/:noteId', async (req, res, next) => {
  try {
    const noteId = req.params.noteId;

    const likes = await prisma.like.findMany({
      where: { noteId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            profilePic: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(likes);
  } catch (err) {
    next(err);
  }
});
