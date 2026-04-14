from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"])

# 🔥 YOUR GEMINI KEY DIRECTLY (from .env OPENAI_KEY)
api_key = os.getenv('GEMINI_API_KEY') or os.getenv('OPENAI_KEY')
print(f"🔑 API Key: {'OK' if api_key else 'MISSING'} ({api_key[:20]}...)") if api_key else print("🔑 NO KEY FOUND!")

if api_key:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel('gemini-2.5-flash')
    print("✅ Gemini Client ready: OK")
else:
    print("❌ NO API KEY - Add GEMINI_API_KEY=AIzaSyDAKor1ZNkcJ1ADhne__5eyvd435kTZVYQ to .env")
    model = None

chat_history = {}

@app.route('/')
def home():
    return jsonify({
        "status": "Study AI Chatbot Backend LIVE! 🚀", 
        "gemini_ready": model is not None,
        "api_key_loaded": bool(api_key)
    })

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_msg = data.get('message', '').strip()
    user_id = data.get('user_id', 'default')

    if not user_msg:
        return jsonify({"error": "No message provided."}), 400
    # ...existing code...
    return jsonify({"response": "This is a placeholder response."})

# Vercel expects 'app' to be the entrypoint
handler = app
