import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { fal } from '@fal-ai/client';
import { readFile, unlink } from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';

const app = express();
const PORT = process.env.PORT || 3001;
const MODEL_ID = 'fal-ai/kling-video/v2.6/standard/motion-control';

fal.config({ credentials: process.env.FAL_KEY });

app.use(cors());
app.use(express.json());

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 },
});

const tasks = new Map();

async function uploadToFal(filePath) {
  const buffer = await readFile(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mimeMap = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.mp4': 'video/mp4',
    '.mov': 'video/quicktime',
    '.avi': 'video/x-msvideo',
    '.webm': 'video/webm',
    '.mkv': 'video/x-matroska',
  };
  const mime = mimeMap[ext] || 'application/octet-stream';
  const file = new File([buffer], path.basename(filePath), { type: mime });
  const url = await fal.storage.upload(file);
  return url;
}

app.post(
  '/api/generate',
  upload.fields([
    { name: 'photo', maxCount: 1 },
    { name: 'video', maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const photoFile = req.files?.photo?.[0];
      const videoFile = req.files?.video?.[0];

      if (!photoFile || !videoFile) {
        return res.status(400).json({ error: 'Необходимо загрузить фото и видео' });
      }

      const [imageUrl, videoUrl] = await Promise.all([
        uploadToFal(photoFile.path),
        uploadToFal(videoFile.path),
      ]);

      await Promise.all([unlink(photoFile.path), unlink(videoFile.path)]).catch(() => {});

      const { request_id } = await fal.queue.submit(MODEL_ID, {
        input: {
          image_url: imageUrl,
          video_url: videoUrl,
          character_orientation: 'video',
          prompt: req.body.prompt || 'person performing movements naturally',
        },
      });

      tasks.set(request_id, {
        status: 'IN_QUEUE',
        createdAt: Date.now(),
        result: null,
      });

      res.json({ requestId: request_id });
    } catch (err) {
      console.error('Generate error:', err);
      res.status(500).json({ error: err.message || 'Ошибка генерации' });
    }
  },
);

app.get('/api/status/:requestId', async (req, res) => {
  try {
    const { requestId } = req.params;
    const status = await fal.queue.status(MODEL_ID, {
      requestId,
      logs: true,
    });

    if (status.status === 'COMPLETED') {
      const result = await fal.queue.result(MODEL_ID, { requestId });
      tasks.set(requestId, {
        status: 'COMPLETED',
        result: result.data,
      });
      return res.json({
        status: 'COMPLETED',
        videoUrl: result.data?.video?.url,
      });
    }

    res.json({
      status: status.status,
      logs: status.logs,
      queuePosition: status.queue_position,
    });
  } catch (err) {
    console.error('Status error:', err);
    res.status(500).json({ error: err.message || 'Ошибка проверки статуса' });
  }
});

app.get('/api/download', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: 'URL не указан' });

    const response = await fetch(url);
    if (!response.ok) throw new Error('Не удалось скачать видео');

    res.setHeader('Content-Type', 'video/mp4');
    res.setHeader('Content-Disposition', 'attachment; filename="clone-video.mp4"');
    response.body.pipe(res);
  } catch (err) {
    console.error('Download error:', err);
    res.status(500).json({ error: 'Ошибка скачивания' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
