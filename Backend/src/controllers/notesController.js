import Note from "../../models/Note.js";


//controller for getting the notes.
export async function getAllNotes(_, res) {   //if we are not using a parameter then we can skip thme using _. here req was skipped.
  try {
    const notes = await Note.find().sort({createdAt: -1}); //find all the notes inside the Note.  and .sort({createdAt: -1}) helps the note to be sorted according to the newest at first(top) (desc. order).
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in getAllNotes controller", error);
    res.status(500).json({ message: "Internal server error " });
  }
}

//controller for getting a specific note using id.
export async function getNoteById(req, res) {
  try {
    const note = await Note.findById(req.params.id); //find the note by its id.

    if(!note) return res.status(404).json({message: "Note not found!"})

    res.status(200).json(note);
  } catch (error) {
    console.error("Error in getNoteById controller", error);
    res.status(500).json({ message: "Internal server error " });
  }
}

//controller for creating a new notes.
export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const note = new Note({ title: title, content: content }); //can use shorthand property here.

    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.error("Error in createNote controller", error);
    res.status(500).json({ message: "Internal server error " });
  }
}

//controller for updating an existing node.
export async function updateNote(req, res) {
  try {
    const {title, content} = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {title, content},
      { 
        new: true,
      }    //By default, findByIdAndUpdate() returns the document as it was before update was applied. If you set new: true, findByIdAndUpdate() will instead give you the object after update was applied.
    );   //updates the note by selecting it from its id.
    
    if (!updatedNote) return res.status(404).json({ message: "Note not found" })   //if user tries to update the note with the id that doesnot exists.

    res.status(200).json(updatedNote);
  } catch (error) {
    console.error("Error in updateNote controller", error);
    res.status(500).json({ message: "Internal server error " });
  }
}

//controller for deleting an existing node.
export async function deleteNote(req, res) {
  try {
    const {title, content} = req.body;
    const deletedNote = await Note.findByIdAndDelete(
      req.params.id,
      {title, content},
      {
        new: true,
      }
    );

    if (!deletedNote) return res.status(404).json({ message: "Note not found"})
    
    res.status(200).json(deletedNote);
  } catch (error) {
    console.error("Error in deleteNote controller", error);
    res.status(500).json({ message: "Internal server error " });
  }
}
