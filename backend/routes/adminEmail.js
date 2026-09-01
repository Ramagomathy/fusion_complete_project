import express from 'express';
import { adminEmails } from '../config/db.js';

const router = express.Router();

router.get('/admin-emails', (req, res) => {
  res.json({ adminEmails });
});

export default router;