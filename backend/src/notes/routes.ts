import { Router } from 'express';
import { z } from 'zod';
import { authRequired } from '../middleware/auth.js';
import { prisma } from '../lib/db.js';

export const notesRouter = Router();

// Get all notes (requires authentication)
notesRouter.get('/', authRequired, async (req: any, res, next) => {
  try {
    const currentUserId = req.user.uid;

    const notes = await prisma.note.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            profilePic: true,
          },
        },
        likes: {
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
        },
        _count: {
          select: {
            likes: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Transform the data to include isLikedByCurrentUser
    const transformedNotes = notes.map((note) => ({
      ...note,
      likesCount: note._count.likes,
      isLikedByCurrentUser: currentUserId
        ? note.likes.some((like) => like.userId === currentUserId)
        : false,
      likes: note.likes,
    }));

    res.json(transformedNotes);
  } catch (err) {
    next(err);
  }
});

// Create a note
notesRouter.post('/', authRequired, async (req: any, res, next) => {
  try {
    const bodySchema = z.object({
      content: z.string().min(1).max(500),
    });
    const { content } = bodySchema.parse(req.body);

    const note = await prisma.note.create({
      data: {
        content,
        userId: req.user.uid,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            profilePic: true,
          },
        },
        likes: {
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
        },
        _count: {
          select: {
            likes: true,
          },
        },
      },
    });

    const transformedNote = {
      ...note,
      likesCount: note._count.likes,
      isLikedByCurrentUser: false,
      likes: note.likes,
    };

    const io = req.app.get('io');
    io.emit('new-note', transformedNote);

    res.status(201).json(transformedNote);
  } catch (err) {
    next(err);
  }
});

// Delete a note
notesRouter.delete('/:id', authRequired, async (req: any, res, next) => {
  try {
    const noteId = req.params.id;

    const note = await prisma.note.findUnique({
      where: { id: noteId },
      select: {
        id: true,
        userId: true,
      },
    });

    if (!note) {
      return res.status(404).json({ error: 'Bilješka nije pronađena' });
    }

    if (note.userId !== req.user.uid) {
      return res
        .status(403)
        .json({ error: 'Možete samo brisati svoje bilješke' });
    }

    await prisma.note.delete({
      where: { id: noteId },
    });

    const io = req.app.get('io');
    io.emit('delete-note', noteId);

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
