const Notes = require("../../models/config/notes_db");

/**
 * @controller CreateNotes
 * @description Naya note database mein save karne ke liye.
 */
const CreateNotes = async (req, res) => {
    const { title, description, tags } = req.body;
    try {
        // Input validation: Title aur Description mandatory hain
        if (!title || !description) {
            return res.status(400).json({
                status: false,
                message: "Title and description fields cannot be empty."
            });
        }

        // Database mein naya note document create karna
        let newNote = await Notes.create({
            title: title,
            description: description,
            tags: tags
        });

        // Success response: 201 (Created)
        return res.status(201).json({
            status: true,
            message: "Note created successfully.",
            data: newNote
        });

    } catch (error) {
        console.error("CreateNotes Error:", error.message);
        return res.status(500).json({
            status: false,
            message: "Failed to create note. Internal server error.",
            error: error.message
        });
    }
}

/**
 * @controller GetNotes
 * @description Saare saved notes ko fetch karne ke liye.
 */
const GetNotes = async (req, res) => {
    try {
        let allNotes = await Notes.find();
        
        // Data fetch success hone par 200 (OK) use karein
        return res.status(200).json({
            status: true,
            message: "Notes retrieved successfully.",
            data: allNotes
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Failed to fetch notes. Internal server error.",
            error: error.message
        });
    }
}

/**
 * @controller GetNotesById
 * @description Specific ID ke zariye single note fetch karne ke liye.
 */
const GetNotesById = async (req, res) => {
    const noteId = req.params.noteId; // Param name consistency rakhen
    try {
        if (!noteId) {
            return res.status(400).json({
                status: false,
                message: "Note ID is required."
            });
        }

        let note = await Notes.findById(noteId);
        if (!note) {
            return res.status(404).json({
                status: false,
                message: "Note not found."
            });
        }
        
        return res.status(200).json({
            status: true,
            data: note
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error fetching note by ID.",
            error: error.message
        });
    }
}

/**
 * @controller UpdateNotesById
 * @description Existing note ko update karne ke liye.
 */
const UpdateNotesById = async (req, res) => {
    const { title, description, tags } = req.body;
    const noteId = req.params.noteId;
    try {
        if (!noteId) {
            return res.status(400).json({
                status: false,
                message: "Note ID is required for update."
            });
        }

        // runValidators: true se schema rules check hote hain
        let updatedNote = await Notes.findByIdAndUpdate(
            noteId, 
            { title, description, tags }, 
            { new: true, runValidators: true } // Fixed typo: runValidators
        );

        if (!updatedNote) {
            return res.status(404).json({
                status: false,
                message: "Note not found for update."
            });
        }

        return res.status(200).json({
            status: true,
            message: "Notes Updated Successfully",
            data: updatedNote
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error updating note.",
            error: error.message
        });
    }
}

/**
 * @controller DeleteNotesById
 * @description Note ko permanent delete karne ke liye.
 */
const DeleteNotesById = async (req, res) => {
    const noteId = req.params.noteId;
    try {
        if (!noteId) {
            return res.status(400).json({
                status: false,
                message: "Note ID is required for deletion."
            });
        }

        let deletedNote = await Notes.findByIdAndDelete(noteId);
        if (!deletedNote) {
            return res.status(404).json({
                status: false,
                message: "Note not found for deletion."
            });
        }

        return res.status(200).json({
            status: true,
            message: "Notes Deleted Successfully",
            data: deletedNote
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error deleting note.",
            error: error.message
        });
    }
}

module.exports = {
    CreateNotes,
    GetNotes,
    GetNotesById,
    UpdateNotesById,
    DeleteNotesById
};