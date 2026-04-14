import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userId] = useState("user_" + Math.random().toString(36).substr(2, 9));
  const messagesEndRef = useRef(null);
  const [theme, setTheme] = useState("dark");
  const canvasRef = useRef(null);

  // 🤖 3 STUDYING ROBOTS + Particles (REPLACED)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let frameId;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    // ✨ Particles
    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 1.2 + 0.4,
      color: `hsl(${180 + Math.random() * 80}, 70%, 65%)`
    }));

    // 🤖 3 STUDYING ROBOTS
    const robots = [
      {
        x: canvas.width * 0.2,
        y: canvas.height * 0.3,
        vx: 0.4,
        vy: 0.3,
        bodyColor: '#4a90e2',  // Blue
        headColor: '#ffcc00',  // Yellow
        antennaColor: '#ff6b6b', // Red
        bookFloat: 0,
        readTimer: 0,
        size: 1.0
      },
      {
        x: canvas.width * 0.6,
        y: canvas.height * 0.4,
        vx: -0.5,
        vy: 0.4,
        bodyColor: '#7b68ee',  // Purple
        headColor: '#ffd700',  // Gold
        antennaColor: '#ff1493', // Pink
        bookFloat: 0,
        readTimer: 120,
        size: 0.9
      },
      {
        x: canvas.width * 0.8,
        y: canvas.height * 0.2,
        vx: 0.6,
        vy: -0.3,
        bodyColor: '#20b2aa',  // Teal
        headColor: '#ff8c00',  // Orange
        antennaColor: '#32cd32', // Green
        bookFloat: 0,
        readTimer: 240,
        size: 1.1
      }
    ];

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // ✨ Particles
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.save();
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.restore();
      });

      // 🤖 3 ROBOTS STUDYING
      robots.forEach((robot, index) => {
        // Gentle floating movement
        robot.x += robot.vx * 0.3;
        robot.y += robot.vy * 0.3;
        
        // Soft bounce
        if (robot.x < 50 || robot.x > canvas.width - 80) robot.vx *= -0.8;
        if (robot.y < 50 || robot.y > canvas.height - 100) robot.vy *= -0.8;
        
        // Reading animation
        robot.readTimer++;
        if (robot.readTimer > 180) robot.readTimer = 0;
        
        robot.bookFloat = Math.sin(robot.readTimer * 0.1) * 3;

        // DRAW CUTE ROBOT
        ctx.save();
        ctx.scale(robot.size, robot.size);
        ctx.translate(robot.x / robot.size, robot.y / robot.size);
        
        // Body
        ctx.shadowColor = robot.bodyColor;
        ctx.shadowBlur = 12;
        ctx.fillStyle = robot.bodyColor;
        ctx.beginPath();
        ctx.ellipse(0, 5, 22, 32, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Head
        ctx.shadowColor = robot.headColor;
        ctx.shadowBlur = 10;
        ctx.fillStyle = robot.headColor;
        ctx.beginPath();
        ctx.arc(0, -20, 15, 0, Math.PI * 2);
        ctx.fill();
        
        // Cute Eyes (happy studying)
        ctx.fillStyle = '#fff';
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(-6, -22, 4, 0, Math.PI * 2);
        ctx.arc(6, -22, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = robot.readTimer > 90 ? '#4a90e2' : '#333';
        ctx.beginPath();
        ctx.arc(-4, -21, 2, 0, Math.PI * 2);
        ctx.arc(4, -21, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Blush (studying happy)
        ctx.fillStyle = 'rgba(255, 182, 193, 0.6)';
        ctx.beginPath();
        ctx.arc(-10, -15, 3, 0, Math.PI * 2);
        ctx.arc(10, -15, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Cute Antenna
        ctx.strokeStyle = robot.antennaColor;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.shadowColor = robot.antennaColor;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.moveTo(0, -32);
        ctx.lineTo(0, -42);
        ctx.stroke();
        
        ctx.fillStyle = robot.antennaColor;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(0, -44, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // 📚 BOOK (floating)
        ctx.shadowColor = '#8b4513';
        ctx.shadowBlur = 8;
        ctx.fillStyle = '#deb887';
        ctx.beginPath();
        ctx.rect(-12, 10 + robot.bookFloat, 24, 12);
        ctx.fill();
        
        ctx.fillStyle = '#8b4513';
        ctx.font = 'bold 8px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('📚', 0, 17 + robot.bookFloat);
        
        ctx.restore();
      });
      
      frameId = requestAnimationFrame(animate);
    };
    
    resize();
    window.addEventListener("resize", resize);
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  // ✅ FIXED: Local Backend URL + Better Error Message
  const sendMessage = async (e) => {
    if (e) e.preventDefault();
    if (!message.trim()) return;
    
    const userMsg = { from: "user", text: message };
    setChat(prev => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      // ✅ LOCAL BACKEND URL (Line 105 FIXED!)
      const res = await axios.post("http://127.0.0.1:5000/chat", {
        message: userMsg.text,
        user_id: userId
      });
      const botMsg = {
        from: "bot",
        text: res.data.reply,
        emotion: res.data.emotion,
        history_length: res.data.history_length || 0
      };
      setChat(prev => [...prev, botMsg]);
    } catch (err) {
      setChat(prev => [...prev, { 
        from: "bot", 
        text: "❌ Backend connect nahi ho raha!\n\n🔧 SOLUTION:\n1. Terminal 1: cd backend → python app.py\n2. http://127.0.0.1:5000 check karo\n3. Gemini API key .env में add karo" 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setChat([]);
    setMessage("");
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className={`min-h-screen relative transition-all duration-500 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 text-white' 
        : 'bg-gradient-to-br from-indigo-50 via-blue-50/50 to-purple-50 text-slate-900'
    }`}>
      
      {/* 🤖 Canvas with 3 Studying Robots + Particles */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" style={{ opacity: 0.5 }} />
      
      {/* Header */}
      <header className="w-full py-12 text-center z-20 relative">
        <h1 className="text-5xl md:text-7xl font-black tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-2xl mb-4">
          StudyGenius AI
        </h1>
        <div className="flex justify-center items-center gap-4 text-lg opacity-80">
          <span>{chat.length} messages</span>
          <button
            onClick={toggleTheme}
            className={`px-6 py-2 rounded-xl font-semibold shadow-lg transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-white/20 hover:bg-white/30 border border-white/30'
                : 'bg-white shadow-md hover:shadow-lg'
            }`}
          >
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 flex flex-col lg:flex-row gap-8 h-[85vh]">
        
        {/* Sidebar */}
        <aside className="lg:w-80 flex flex-col gap-4 bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20 h-fit sticky top-4 self-start lg:block hidden">
          <h3 className="text-xl font-bold mb-6 text-center bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Quick Study
          </h3>
          
          <button
            onClick={() => setMessage("create a time table for study")}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 text-left"
          >
            <span className="text-2xl">📚</span>
            <span>Daily Routine</span>
          </button>

          <button
            onClick={() => setMessage("mathematics related doubt")}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-600 hover:to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 text-left"
          >
            <span className="text-2xl">📐</span>
            <span>mathematics</span>
          </button>

          <button
            onClick={() => setMessage(" project related doubt")}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 text-left"
          >
            <span className="text-2xl">🤖</span>
            <span>project</span>
          </button>

          <button
            onClick={() => setMessage("Give a motivational quote for study motivation")}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-yellow-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 text-left mt-2"
          >
            <span className="text-2xl">💪</span>
            <span>Motivational Quotes</span>
          </button>

          <button
            onClick={clearChat}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-3 justify-center mt-auto"
          >
            <span className="text-2xl">🗑️</span>
            <span>Clear Chat</span>
          </button>
        </aside>

        {/* Main Chat */}
        <main className="flex-1 bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 flex flex-col overflow-hidden">
          
          <div className="flex-1 overflow-y-auto space-y-6 pr-4 mb-8">
            {chat.length === 0 && !loading && (
              <div className="flex flex-col items-center justify-center h-full text-center py-32 opacity-70">
                <div className="text-6xl mb-8 animate-bounce">✨</div>
                <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-2xl">
                  ASK ANYTHING !
                </h2>
                <p className="text-xl max-w-lg mx-auto opacity-90 font-semibold">
                  Your AI study assistant is ready to help 🚀
                </p>
              </div>
            )}

            {chat.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-2xl p-6 rounded-3xl shadow-xl transition-all duration-300 ${
                  msg.from === "user"
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-br-xl hover:shadow-2xl"
                    : theme === 'dark'
                      ? "bg-white/15 backdrop-blur-xl border border-white/30 rounded-bl-xl"
                      : "bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-bl-xl"
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed text-lg">{msg.text}</p>
                  {msg.emotion && (
                    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/20">
                      <span className="text-sm font-mono bg-white/20 px-3 py-1 rounded-full">
                        💭 {msg.emotion}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-3xl rounded-bl-xl shadow-xl px-8 py-6 flex items-center gap-4 max-w-xl">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                  <span className="text-lg font-semibold">Wait I Am Thinking...</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendMessage} className={`backdrop-blur-xl rounded-3xl p-6 shadow-2xl border ${
            theme === 'dark' ? 'bg-white/15 border-white/30' : 'bg-white/90 border-gray-200/50'
          }`}>
            <div className="flex items-end gap-4">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.ctrlKey && e.key === 'Enter' && sendMessage(e)}
                disabled={loading}
                placeholder="Ask your study doubt... (Ctrl+Enter)"
                className={`flex-1 rounded-2xl px-6 py-4 text-lg focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-300 shadow-lg ${
                  theme === 'dark' 
                    ? 'bg-white/20 border border-white/30 text-white placeholder-white/60' 
                    : 'bg-white border border-gray-200/50 text-slate-900 placeholder-slate-500'
                }`}
                autoFocus
              />
              <button
                type="submit"
                disabled={loading || !message.trim()}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-bold px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  'Send →'
                )}
              </button>
            </div>
          </form>
        </main>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        .animate-bounce { animation: bounce 2s infinite; }
      `}</style>
    </div>
  );
}

export default App;
