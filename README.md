# Smart Public Complaints Backend 🚀

AI-powered backend for the Smart Public Complaint App, built with Node.js, Express, and the Groq API (LLaMA 3.1).

## Features

- REST API for AI-driven complaint processing and chat
- Powered by [Groq SDK](https://console.groq.com/) with the `llama-3.1-8b-instant` model
- CORS-enabled for frontend integration
- Environment-based configuration via `.env`

## Tech Stack

| Layer       | Technology            |
|-------------|----------------------|
| Runtime     | Node.js (ESM)        |
| Framework   | Express              |
| AI Provider | Groq API (LLaMA 3.1) |
| HTTP Client | Axios                |
| Config      | dotenv               |

## Getting Started

### Prerequisites

- Node.js v18+
- A [Groq API key](https://console.groq.com/)

### Installation

```bash
# Clone the repository
git clone https://github.com/SmartAlgo-Squad/Smart-public-complaints-backend.git
cd Smart-public-complaints-backend

# Install dependencies
npm install
```

### Configuration

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
```

### Running the Server

```bash
# Production
npm start

# Development
npm run dev
```

The server will start at `http://localhost:5000`.

## API Reference

### Health Check

```
GET /
```

Returns a confirmation that the server is running.

**Response:**
```
Smart AI Backend is running 🚀
```

---

### Chat with AI

```
POST /api/ai/chat
```

**Request Body:**

```json
{
  "message": "Your complaint or question here"
}
```

**Response:**

```json
{
  "reply": "AI-generated response"
}
```

**Error Response (400):**

```json
{
  "error": "Message is required"
}
```

**Error Response (500):**

```json
{
  "error": "AI service failed"
}
```

## Project Structure

```
Smart-public-complaints-backend/
├── routes/
│   └── ai.routes.js       # Express route for /api/ai/chat
├── services/
│   └── gemini.service.js  # Groq AI service logic
├── server.js              # App entry point
├── package.json
└── .env                   # Environment variables (not committed)
```

## License

ISC © [Aditya Sharma](https://github.com/SmartAlgo-Squad)
