const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// Routes Import
const router = require("./routes/user_routes");
const NotesRouter = require("./routes/notes_routes");
const QuizRouter = require("./routes/quiz_routes");

// Environment variables initialize karna
dotenv.config();

const app = express();

// ==========================================
// MIDDLEWARES
// ==========================================
app.use(express.json()); // JSON body parsing ke liye
app.use(cors()); // Cross-Origin Resource Sharing enable karna
app.use(express.urlencoded({ extended: false })); // URL-encoded data parsing ke liye

// ==========================================
// ROUTES MOUNTING
// ==========================================
// Base path routes
app.use("/", router);

// Specific feature routes
app.use("/notes", NotesRouter);
app.use("/quiz", QuizRouter);

// Server Configuration
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port: ${PORT}`);
});