import mongoose from "mongoose";

// 1st step: You need to create a schema.
// 2nd step: You would create  a model based off of that schema.

const noteSchema = new mongoose.Schema({
        title: {
            type: String,
            required: true
        },
        content: {
            type:String,
            required: true
        },
    },
    { timestamps: true } //MoongoDB by default will add the createdAt / updatedAt fields.
);

const Note = mongoose.model("Note", noteSchema);  //baically create a "Note" model based up of "noteSchema" that we defined at (1).

export default Note;