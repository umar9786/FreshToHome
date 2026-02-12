import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// @desc    Upload an image
// @route   POST /api/upload
// @access  Private (farmer/admin)
router.post('/', protect, upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No image file provided' });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({
        message: 'Image uploaded successfully',
        imageUrl,
        filename: req.file.filename,
    });
});

export default router;
