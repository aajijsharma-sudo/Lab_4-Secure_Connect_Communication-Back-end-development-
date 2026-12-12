const express = require('express');
const Note = require('../models/Note');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');
const appEvents = require('../events/appEvents');

const router = express.Router();

// Protect all note routes
router.use(verifyToken);

// CREATE Note - POST /api/notes
router.post('/', async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = await Note.create({
      title,
      content,
      owner: req.user.id,
    });

    appEvents.emit('noteCreated', note);
    return res.status(201).json(note);
  } catch (error) {
    return res.status(400).json({ message: 'Failed to create note', error: error.message });
  }
});

// READ User's Notes - GET /api/notes
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ owner: req.user.id });
    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// UPDATE Note - PUT /api/notes/:id
router.put('/:id', async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { title: req.body.title, content: req.body.content },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({ message: 'Note not found or unauthorized' });
    }
    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// DELETE Note - DELETE /api/notes/:id
router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!note) {
      return res.status(404).json({ message: 'Note not found or unauthorized' });
    }
    return res.status(200).json({ message: 'Note deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// RBAC Demo Route (Admin Only) - GET /api/notes/admin/all
router.get('/admin/all', authorizeRoles('admin'), async (req, res) => {
  const allNotes = await Note.find();
  return res.status(200).json(allNotes);
});

module.exports = router;
