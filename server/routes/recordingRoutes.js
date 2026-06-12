import express from 'express';
import {
  createRecording,
  getRecordings,
  getRecordingById,
  updateRecording,
  deleteRecording
} from '../controllers/recordingController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', createRecording);
router.get('/', getRecordings);
router.get('/:id', getRecordingById);
router.put('/:id', updateRecording);
router.delete('/:id', deleteRecording);

export default router;
