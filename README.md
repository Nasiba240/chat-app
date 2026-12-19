# AI Chat App

An AI-powered chatbot built using Node.js, Express, MongoDB, and Google Gemini. Users can ask questions, receive AI-generated answers, and continue conversations with memory of previous messages.

## Features

- AI chatbot powered by Google Gemini.
- System prompt for clear and helpful responses.
- Conversation memory using MongoDB.
- Multiple Gemini models available through a dropdown menu.
- Markdown rendering for AI responses.
- Stores previous conversations in the database.

## Technologies Used

- Node.js
- Express.js
- EJS
- MongoDB Atlas
- Mongoose
- Google Gemini AI
- AI SDK
- HTML, CSS, and JavaScript

## Environment Variables

Create a `.env` file in the project root and add:

```env
MONGO_URI=your_mongodb_connection_string
GOOGLE_GENERATIVE_AI_API_KEY=your_google_api_key
AI_GATEWAY_API_KEY=your_vercel_ai_gateway_key
```

**Note:** Never share or upload your actual API keys or database connection string.

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Nasiba240/chat-app.git
```

2. Open the project folder:

```bash
cd chat-app
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and add your environment variables.

5. Start the application:

```bash
npm run dev
```

6. Open your browser and visit:

```text
http://localhost:3000
```

## Live Demo

https://chat-app-one-snowy-93.vercel.app/

## GitHub Repository

https://github.com/Nasiba240/chat-app