import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { userRouter } from './user/routes';
import { notesRouter } from './notes/routes';
import { likesRouter } from './likes/routes';
import { errorHandler } from './middleware/error';
import { env } from './env';

const PORT = env.PORT;

async function main() {
  const app = express();
  const server = createServer(app);
  const io = new Server(server, {
    cors: {
      origin: env.FRONTEND_URL,
      methods: ['GET', 'POST'],
    },
  });

  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true,
    })
  );
  app.use(cookieParser());
  app.use(express.json());

  app.use('/api', userRouter);
  app.use('/api/notes', notesRouter);
  app.use('/api/likes', likesRouter);

  app.use(errorHandler);

  // Socket.IO connection handling
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });

  // We gotta make the socket accessible in routes so we have to set it here
  app.set('io', io);

  server.listen(PORT, () => console.log(`Running server on port: ${PORT}`));
}

main().catch((e) => {
  console.error('Fatal startup error:', e);
  process.exit(1);
});
