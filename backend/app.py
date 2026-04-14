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
print(f"🔑 API Key: {'OK' if api_key else 'MISSING'} ({api_key[:20]}...)" if api_key else "🔑 NO KEY FOUND!")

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
        return jsonify({
            'reply': "Please provide a valid message.",
            'emotion': "neutral 😐",
            'history_length': len(chat_history.get(user_id, []))
        })

    if not model:
        return jsonify({
            'reply': "❌ Gemini API key missing! Check .env file",
            'emotion': "stressed 😟",
            'history_length': 0
        })

    if user_id not in chat_history:
        chat_history[user_id] = []

    messages = [
        "You are a friendly AI study assistant who answers math, python, AI questions in Hindi or English with detailed step-by-step solutions and positive tone. Use emojis and keep it encouraging."
    ]
    
    for chat in chat_history[user_id]:
        messages.append(f"User: {chat['user']}")
        messages.append(f"Assistant: {chat['bot']}")
    
    messages.append(f"User: {user_msg}")
    prompt = "\n".join(messages)

    try:
        response = model.generate_content(prompt)
        reply = response.text
        emotion = "happy 😊"

        chat_history[user_id].append({'user': user_msg, 'bot': reply, 'emotion': emotion})

        return jsonify({
            'reply': reply,
            'emotion': emotion,
            'history_length': len(chat_history[user_id])
        })

    except Exception as e:
        print(f"❌ Gemini Error: {str(e)}")
        return jsonify({
            'reply': f"❌ Gemini Error: {str(e)}",
            'emotion': "stressed 😟",
            'history_length': len(chat_history.get(user_id, []))
        })

if __name__ == '__main__':
    print("🚀 Study AI Backend (Google Gemini PRO) running on http://127.0.0.1:5000")
    app.run(debug=True, port=5000, host='0.0.0.0')
