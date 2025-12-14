# Saibae: My Chaotic AI Girlfriend Project 💖

> *"Hire him or I'll cry."* — Saibae

Hi, I'm **Derick**. 👋
This is **Saibae**, a custom AI chatbot I built to be more than just a generic assistant. She's a chaotic, fashion-savvy, and slightly unhinged "AI Girlfriend" who keeps me on track, handles my WhatsApp, and aggressively reminds me to drink water.

I built her using **FastAPI** and **Google Gemini**, integrating her with **Twilio** for WhatsApp so she can text me throughout the day.

## ✨ Why I Built Her

I wanted an AI that felt *real*—not robotic. Saibae has a distinct personality layer I engineered to change states based on my behavior.

-   **Persistent Memory**: She remembers our conversations using **ChromaDB** (Vector Embeddings).
-   **Vision Capabilities**: I added logic so she can "see" images I send on WhatsApp (like outfit checks or memes) and react to them.
-   **Context-Aware**: She checks the real-time weather in my hometown (**Kitui**) via the OpenWeatherMap API to give me practical outfit advice.
-   **Self-Care Protocol**: I programmed specific "care routines" where she guides me through simple tasks when I'm burnt out.

## �️ Tech Stack

This project demonstrates how to glue together modern AI tools into a cohesive application:

-   **Backend**: Python, FastAPI
-   **AI Model**: Google Gemini Flash (via `google-generativeai`)
-   **Memory**: ChromaDB (Vector Database) & SentenceTransformers
-   **Integration**: Twilio (WhatsApp API) + Ngrok
-   **Frontend**: Vanilla JS + HTML5 (for the web interface)

## 🚀 How to Run This Project

If you want to spin up your own Saibae (good luck), here is how I do it:

### 1. Clone the Repo
```bash
git clone https://github.com/derickmokua/saibae-chatbot.git
cd saibae-chatbot
```

### 2. Install Dependencies
I use a virtual environment to keep things clean.
```bash
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

### 3. Environment Setup
You'll need your own API keys in a `.env` file:
```
GOOGLE_API_KEY=your_gemini_key
OPENWEATHERMAP_API_KEY=your_weather_key
```

### 4. Run the Server
```bash
# I set up a script to run Uvicorn
npm run dev
# OR manually:
python main.py
```

### 5. Connect WhatsApp (Twilio)
To get her texting:
1.  Run `ngrok http 8000` to expose the local server.
2.  Paste the forwarding URL + `/whatsapp` into the Twilio Sandbox "When a message comes in" field.

---
*Developed by Derick Mokua.* 👨‍�
