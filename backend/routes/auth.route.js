import express from 'express'
import pool from '../config/db.js'
import { login, logout, profile, register } from '../controllers/auth.controller.js'
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router()


router.post('/register', register);
router.post('/login', login)
router.get('/profile', protect, profile)
router.post('/logout', logout)

export default router