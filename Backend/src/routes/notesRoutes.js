import express from "express";
import { createNote, deleteNote, getAllNotes, getNoteById, updateNote } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes );
router.get("/:id", getNoteById ); //if user tries to fetch a certain note (not all) using a specific id.
router.post("/", createNote );
router.put("/:id", updateNote);
router.delete("/:id", deleteNote );  //also passing the id through irl to perform actions like put and delete. as done in notesController.js.

export default router;
