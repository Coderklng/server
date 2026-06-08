const Quiz = require("../../models/config/quiz_db");



/**
 * @controller CreateQuiz
 * @description Naya quiz question database mein save karne ke liye.
 */
const CreateQuiz = async (req, res) => {
    const { question, options, answer, difficulty } = req.body;
    try {
        // Validation: Saari fields required hain
        if (!question || !options || !answer) {
            return res.status(400).json({
                status: false,
                message: "All fields (question, options, answer, difficulty) are required."
            });
        }

        let newQuiz = await Quiz.create({
            question,
            options,
            answer,
            difficulty
        });

        return res.status(201).json({
            status: true,
            message: "Quiz question created successfully.",
            data: newQuiz
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Internal server error while creating quiz.",
            error: error.message
        });
    }
}

/**
 * @controller GetQuiz
 * @description Saare quiz questions fetch karne ke liye.
 */
const GetQuiz = async (req, res) => {
    try {
        let allQuiz = await Quiz.find();
        return res.status(200).json({
            status: true,
            message: "Quiz questions retrieved successfully.",
            data: allQuiz
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Internal server error while fetching quiz.",
            error: error.message
        });
    }
}

/**
 * @controller GetQuizById
 * @description Specific ID se ek quiz question fetch karne ke liye.
 */
const GetQuizById = async (req, res) => {
    const quizId = req.params.quizId; // Naming consistency: quizId
    try {
        if (!quizId) {
            return res.status(400).json({
                status: false,
                message: "Quiz ID is missing."
            });
        }

        let quiz = await Quiz.findById(quizId);
        if (!quiz) {
            return res.status(404).json({
                status: false,
                message: "Quiz question not found."
            });
        }
        
        return res.status(200).json({
            status: true,
            data: quiz
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error fetching quiz by ID.",
            error: error.message
        });
    }
}

/**
 * @controller UpdateQuizById
 * @description Existing quiz question ko update karne ke liye.
 */
const UpdateQuizById = async (req, res) => {
    const { question, options, answer, difficulty } = req.body;
    const quizId = req.params.quizId;
    try {
        if (!quizId) {
            return res.status(400).json({
                status: false,
                message: "Quiz ID is required for update."
            });
        }

        let updatedQuiz = await Quiz.findByIdAndUpdate(
            quizId, 
            { question, options, answer, difficulty }, 
            { new: true, runValidators: true }
        );

        if (!updatedQuiz) {
            return res.status(404).json({
                status: false,
                message: "Quiz question not found for update."
            });
        }

        return res.status(200).json({
            status: true,
            message: "Quiz updated successfully.",
            data: updatedQuiz
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error updating quiz.",
            error: error.message
        });
    }
}

/**
 * @controller DeleteQuizById
 * @description Quiz question ko permanent delete karne ke liye.
 */
const DeleteQuizById = async (req, res) => {
    const quizId = req.params.quizId;
    try {
        if (!quizId) {
            return res.status(400).json({
                status: false,
                message: "Quiz ID is required for deletion."
            });
        }

        let deletedQuiz = await Quiz.findByIdAndDelete(quizId);
        if (!deletedQuiz) {
            return res.status(404).json({
                status: false,
                message: "Quiz question not found for deletion."
            });
        }

        return res.status(200).json({
            status: true,
            message: "Quiz question deleted successfully.",
            data: deletedQuiz
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error deleting quiz.",
            error: error.message
        });
    }
}


module.exports = {
    CreateQuiz,
    GetQuiz,
    GetQuizById,
    UpdateQuizById,
    DeleteQuizById
};