
const express = require("express");
const router = express.Router();

const {
    createNote,
    getNotes,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

// Create a note
router.post("/", createNote);

// Get all notes
router.get("/", getNotes);

// Update a note
router.put("/:id", updateNote);

// Delete a note
router.delete("/:id", deleteNote);

module.exports = router;
