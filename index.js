
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

const app = express();

// Configurations
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({
    extended: true
}));

// Chat Schema
const chatSchema = new mongoose.Schema({
    user_prompt: {
        type: String,
        required: true,
        trim: true
    },
    ai_response: {
        type: String,
        trim: true
    }
}, { timestamps: true });

const Chat = mongoose.model("chat", chatSchema);

// API Endpoints

// Display previous chats
app.get("/", async (req, res) => {
    const chats = await Chat.find();
    res.render("home", { chats });
});

// Create a new chat
app.post("/new", async (req, res) => {

    const prompt = req.body.prompt.trim();
    const selectedModel = req.body.model;

    // Get previous chats from database
    const previousChats = await Chat.find().sort({ createdAt: 1 });

    // Prepare previous messages for AI
    const messages = [];

    previousChats.forEach((chat) => {

        messages.push({
            role: "user",
            content: chat.user_prompt
        });

        if (chat.ai_response) {
            messages.push({
                role: "assistant",
                content: chat.ai_response
            });
        }

    });

    // Add the new question
    messages.push({
        role: "user",
        content: prompt
    });

    // Generate AI response
    const { text } = await generateText({
        model: google(selectedModel),

        // System Prompt
        system: "You are a helpful AI assistant. Give clear, simple, and accurate answers. Explain difficult topics step by step and use examples when needed.",

        // Conversation Memory
        messages: messages,
    });

    // Save conversation in database
    await Chat.insertOne({
        user_prompt: prompt,
        ai_response: text
    });

    res.redirect("/");
});

// Run Application
function runApp() {
    app.listen(3000, () => {
        console.log("Server is running at: http://localhost:3000");
    });
}

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("connected to the database.");
        runApp();
    })
    .catch((e) => {
        console.error("Database connection failed:");
        console.error(e);
    });