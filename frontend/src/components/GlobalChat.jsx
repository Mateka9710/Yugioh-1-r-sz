import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Trophy, Star, ChevronUp, Users } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Level badge component
const LevelBadge = ({ level, title, color, size = 'sm' }) => {
  const sizeClasses = size === 'sm' ? 'text-xs px-1.5 py-0.5' : 'text-sm px-2 py-1';
  return (
    <span
      className={`${sizeClasses} rounded font-bold`}
      style={{ backgroundColor: color, color: level >= 7 ? '#000' : '#fff' }}
    >
      Lv.{level}
    </span>
  );
};

const GlobalChat = ({ user, onUserUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const messagesEndRef = useRef(null);
  const pollInterval = useRef(null);

  // Fetch messages
  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${API}/chat?limit=100`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  // Fetch leaderboard
  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`${API}/leaderboard`);
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  // Start polling when chat is open
  useEffect(() => {
    if (isOpen) {
      fetchMessages();
      fetchLeaderboard();
      pollInterval.current = setInterval(fetchMessages, 3000);
    } else {
      if (pollInterval.current) {
        clearInterval(pollInterval.current);
      }
    }
    return () => {
      if (pollInterval.current) {
        clearInterval(pollInterval.current);
      }
    };
  }, [isOpen]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Send message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    setLoading(true);
    try {
      const response = await axios.post(`${API}/chat`, {
        user_id: user.id,
        message: newMessage.trim()
      });
      
      setMessages([...messages, response.data]);
      setNewMessage('');
      
      // Update user info (level might have changed)
      const userResponse = await axios.get(`${API}/users/${user.id}`);
      if (onUserUpdate) {
        onUserUpdate(userResponse.data);
      }
      
      // Refresh leaderboard
      fetchLeaderboard();
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  // Format time
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' });
  };

  if (!user) return null;

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-400/30 hover:scale-110 transition-transform"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <MessageCircle className="w-6 h-6 text-black" />
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-[60] w-96 h-[500px] bg-[#0a0a12] border border-yellow-400/30 rounded-lg shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-400/20 to-orange-500/20 p-3 border-b border-yellow-400/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-yellow-400" />
                <span className="font-bold text-white">Globális Chat</span>
              </div>
              <button
                onClick={() => setShowLeaderboard(!showLeaderboard)}
                className={`p-1.5 rounded transition-colors ${showLeaderboard ? 'bg-yellow-400/20' : 'hover:bg-yellow-400/10'}`}
              >
                <Trophy className="w-5 h-5 text-yellow-400" />
              </button>
            </div>
            
            {/* User Info */}
            <div className="flex items-center gap-2 mt-2 text-sm">
              <LevelBadge level={user.level} title={user.title} color={user.color} />
              <span className="text-gray-300">{user.username}</span>
              <span className="text-gray-500">• {user.message_count} üzenet</span>
            </div>
            
            {/* Progress to next level */}
            {user.next_threshold && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Következő szint: {user.next_threshold} üzenet</span>
                  <span>{user.message_count}/{user.next_threshold}</span>
                </div>
                <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
                    style={{ width: `${(user.message_count / user.next_threshold) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Leaderboard or Messages */}
          {showLeaderboard ? (
            <div className="flex-1 overflow-y-auto p-3">
              <h3 className="text-yellow-400 font-bold mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Top Párbajozók
              </h3>
              <div className="space-y-2">
                {leaderboard.map((entry) => (
                  <div
                    key={entry.rank}
                    className={`flex items-center gap-3 p-2 rounded-lg ${
                      entry.rank <= 3 ? 'bg-yellow-400/10' : 'bg-white/5'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                      entry.rank === 1 ? 'bg-yellow-400 text-black' :
                      entry.rank === 2 ? 'bg-gray-300 text-black' :
                      entry.rank === 3 ? 'bg-orange-600 text-white' :
                      'bg-gray-700 text-white'
                    }`}>
                      {entry.rank}
                    </span>
                    <LevelBadge level={entry.level} title={entry.title} color={entry.color} />
                    <span className="flex-1 text-white text-sm truncate">{entry.username}</span>
                    <span className="text-gray-400 text-sm">{entry.message_count}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Még nincsenek üzenetek</p>
                  <p className="text-sm">Légy te az első!</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-2 rounded-lg ${
                      msg.user_id === user.id ? 'bg-yellow-400/10 ml-8' : 'bg-white/5 mr-8'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <LevelBadge level={msg.level} title={msg.title} color={msg.color} />
                      <span className="text-sm font-semibold" style={{ color: msg.color }}>
                        {msg.username}
                      </span>
                      <span className="text-xs text-gray-500">{formatTime(msg.timestamp)}</span>
                    </div>
                    <p className="text-gray-200 text-sm break-words">{msg.message}</p>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>
          )}

          {/* Input */}
          {!showLeaderboard && (
            <form onSubmit={handleSendMessage} className="p-3 border-t border-yellow-400/30">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Írj üzenetet..."
                  className="flex-1 bg-white/10 border border-yellow-400/30 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-yellow-400"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !newMessage.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg text-black font-bold hover:from-yellow-300 hover:to-orange-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  );
};

export default GlobalChat;
