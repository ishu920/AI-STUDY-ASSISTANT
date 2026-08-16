# 🤖 AI Study Assistant

An AI-powered web-based Study Assistant that helps students get simple
answers to their academic questions using the Google Gemini API.

## 📌 Project Overview

The AI Study Assistant provides a simple chat-style interface where
students can enter a question and receive an AI-generated answer. The
application uses a **FastAPI backend** to communicate with the **Google
Gemini API**, while the frontend is built with **HTML, CSS, and
JavaScript**.

The project also includes Docker support for the backend and is designed
for cloud deployment.

## ✨ Features

-   🤖 AI-powered question answering
-   💬 Simple chat-based user interface
-   📚 Designed for academic and study-related questions
-   ⚡ Fast responses using Google Gemini
-   🌐 Web-based frontend
-   🔗 Frontend-backend API communication
-   🐳 Docker support for the backend
-   ☁️ Suitable for cloud deployment

## 🛠️ Technologies Used

### Frontend

-   HTML
-   CSS
-   JavaScript

### Backend

-   Python
-   FastAPI
-   Uvicorn
-   Python-dotenv
-   Google GenAI / Gemini API

### Deployment

-   Docker
-   AWS

## 📁 Project Structure

``` text
AI-STUDY-ASSISTANT/
│
├── BACKEND/
│   ├── Dockerfile
│   ├── main.py
│   └── requirements.txt
│
├── FRONTEND/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── DOCS/
│
└── .gitignore
```

## 🔧 Backend

The backend is built with FastAPI.

The main API provides:

### Home endpoint

``` text
GET /
```

Returns a welcome message from the AI Study Assistant.

### Ask endpoint

``` text
GET /ask?question=YOUR_QUESTION
```

The question is sent to the Google Gemini model and the generated answer
is returned to the frontend.

The backend uses the `GEMINI_API_KEY` environment variable for Gemini
API authentication.

## ▶️ How to Run Locally

### 1. Clone the repository

``` bash
git clone https://github.com/ishu920/AI-STUDY-ASSISTANT.git
cd AI-STUDY-ASSISTANT
```

### 2. Set up the backend

``` bash
cd BACKEND
```

Create and activate a Python virtual environment if required:

``` bash
python -m venv venv
```

Install the required packages:

``` bash
pip install -r requirements.txt
```

### 3. Configure the Gemini API key

Create a `.env` file inside the `BACKEND` folder:

``` env
GEMINI_API_KEY=your_gemini_api_key
```

Do not share or commit your API key publicly.

### 4. Start the backend

``` bash
uvicorn main:app --reload
```

The FastAPI server will normally be available at:

``` text
http://127.0.0.1:8000
```

### 5. Run the frontend

Open:

``` text
FRONTEND/index.html
```

in a web browser, or serve the frontend using a local development
server.

Make sure the frontend API URL points to the running backend.

## 🐳 Docker

The backend contains a `Dockerfile` for containerized deployment.

From the `BACKEND` directory, build the Docker image:

``` bash
docker build -t ai-study-assistant-backend .
```

Run the container:

``` bash
docker run -p 8000:8000 --env GEMINI_API_KEY=your_gemini_api_key ai-study-assistant-backend
```

## 🔐 Environment Variables

  Variable           Description
  ------------------ --------------------------------------
  `GEMINI_API_KEY`   API key used to access Google Gemini

Keep API credentials private and never upload them to GitHub.

## 🎯 Project Objective

The main objective of this project is to provide students with an
easy-to-use AI assistant that can answer study-related questions in
simple language and make learning more accessible.

## 🚀 Future Improvements

Possible future enhancements include:

-   User authentication
-   Chat history
-   PDF/document question answering
-   Subject-wise study assistance
-   Voice input and output
-   Personalized study plans
-   Quiz and MCQ generation
-   Improved mobile responsiveness
-   More advanced AI features

## 👩‍💻 Repository

GitHub Repository:

https://github.com/ishu920/AI-STUDY-ASSISTANT

## 📄 License

This project is developed for educational and internship purposes.
