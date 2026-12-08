import mongoose from "mongoose";
import Note from "../models/Note.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({ isPinned: -1, createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function getNoteById(req, res) {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ message: "Invalid note ID format" });
        }

        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getNoteById controller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function createNote(req, res) {
    try {
        const title = req.body.title?.trim();
        const content = req.body.content?.trim();
        const isPinned = Boolean(req.body.isPinned);

        if (!title || !content) {
            return res
                .status(400)
                .json({ message: "Both title and content are required" });
        }

        const note = new Note({ title, content, isPinned });
        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.error("Error in createNote controller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function updateNote(req, res) {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ message: "Invalid note ID format" });
        }

        const existingNote = await Note.findById(id);
        if (!existingNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        const title =
            req.body.title !== undefined ? req.body.title.trim() : existingNote.title;
        const content =
            req.body.content !== undefined
                ? req.body.content.trim()
                : existingNote.content;
        const isPinned =
            req.body.isPinned !== undefined
                ? Boolean(req.body.isPinned)
                : existingNote.isPinned;

        if (!title || !content) {
            return res
                .status(400)
                .json({ message: "Both title and content are required" });
        }

        const updatedNote = await Note.findByIdAndUpdate(
            id,
            { title, content, isPinned },
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedNote);
    } catch (error) {
        console.error("Error in updateNote controller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function deleteNote(req, res) {
    try {
        const { id } = req.params;
        if (!isValidId(id)) {
            return res.status(400).json({ message: "Invalid note ID format" });
        }

        const deletedNote = await Note.findByIdAndDelete(id);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        console.error("Error in deleteNote controller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}