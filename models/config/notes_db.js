const mongoose = require("mongoose");

const NotesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    tags: [String] // Array of strings (jaise: ['BCA', 'Exam', 'Urgent'])
}, { timestamps: true });

const Notes = mongoose.model("Notes", NotesSchema);
module.exports = Notes;