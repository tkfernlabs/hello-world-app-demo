import React, { useState, useEffect } from 'react';
import apiService from './services/api';
import { Message, HealthStatus } from './types';
import MessageCard from './components/MessageCard';
import Loading from './components/Loading';
import Alert from './components/Alert';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [healthStatus, setHealthStatus] = useState<HealthStatus | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);
  const [searchId, setSearchId] = useState('');
  const [searchedMessage, setSearchedMessage] = useState<Message | null>(null);

  // Load messages and health status on component mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [messagesData, healthData] = await Promise.all([
        apiService.getMessages(),
        apiService.checkHealth()
      ]);
      setMessages(messagesData);
      setHealthStatus(healthData);
    } catch (error) {
      console.error('Error loading data:', error);
      setAlert({ type: 'error', message: 'Failed to load data. Please refresh the page.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) {
      setAlert({ type: 'error', message: 'Please enter a message!' });
      return;
    }

    try {
      setSubmitting(true);
      const message = await apiService.createMessage(newMessage);
      setMessages([message, ...messages]);
      setNewMessage('');
      setAlert({ type: 'success', message: 'Message created successfully!' });
    } catch (error) {
      console.error('Error creating message:', error);
      setAlert({ type: 'error', message: 'Failed to create message. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return;
    }

    try {
      await apiService.deleteMessage(id);
      setMessages(messages.filter(msg => msg.id !== id));
      setAlert({ type: 'success', message: 'Message deleted successfully!' });
      
      // Clear searched message if it was deleted
      if (searchedMessage?.id === id) {
        setSearchedMessage(null);
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      setAlert({ type: 'error', message: 'Failed to delete message. Please try again.' });
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) {
      setAlert({ type: 'error', message: 'Please enter a message ID!' });
      return;
    }

    try {
      const message = await apiService.getMessage(parseInt(searchId));
      setSearchedMessage(message);
      setAlert({ type: 'info', message: `Message #${searchId} found!` });
      setSearchId('');
    } catch (error) {
      console.error('Error searching message:', error);
      setSearchedMessage(null);
      setAlert({ type: 'error', message: `Message with ID ${searchId} not found!` });
    }
  };

  const clearSearch = () => {
    setSearchedMessage(null);
    setSearchId('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-600 to-orange-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-6000"></div>
      </div>

      {/* Header with glassmorphism */}
      <header className="relative bg-white/10 backdrop-blur-lg shadow-xl border-b border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="animate-fadeInLeft">
              <h1 className="text-4xl font-black text-white tracking-tight flex items-center gap-2">
                <span className="animate-bounce inline-block">🚀</span>
                <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 text-transparent bg-clip-text">
                  Hello World App
                </span>
                <span className="animate-spin-slow inline-block">✨</span>
              </h1>
              <p className="text-white/80 mt-1 text-lg font-medium">Full-stack message board with React & Node.js</p>
            </div>
            {healthStatus && (
              <div className="text-right animate-fadeInRight">
                <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                  <div className="w-4 h-4 bg-green-400 rounded-full mr-2 animate-pulse shadow-lg shadow-green-400/50"></div>
                  <span className="text-sm text-white font-medium">
                    Server: {healthStatus.status} | DB: {healthStatus.database}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Alert Messages */}
        {alert && (
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        )}

        {/* Create Message Form with glassmorphism and animations */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-8 border border-white/20 transform hover:scale-105 transition-all duration-300 animate-fadeInUp">
          <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
            <span className="animate-pulse">📝</span>
            <span className="bg-gradient-to-r from-cyan-200 to-blue-300 text-transparent bg-clip-text">
              Create New Message
            </span>
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="✨ Type something amazing..."
                className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-2xl focus:ring-4 focus:ring-cyan-400/50 focus:border-cyan-300 resize-none text-white placeholder-white/50 font-medium transition-all duration-300"
                rows={3}
                disabled={submitting}
              />
              <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-xy -z-10"></div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="relative px-8 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed animate-gradient-x overflow-hidden group"
            >
              <span className="relative z-10">
                {submitting ? '✨ Creating Magic...' : '🚀 Create Message'}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>
        </div>

        {/* Search Message Form with neon glow effect */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-8 border border-white/20 transform hover:scale-105 transition-all duration-300 animate-fadeInUp animation-delay-200">
          <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
            <span className="animate-bounce">🔍</span>
            <span className="bg-gradient-to-r from-green-300 to-cyan-300 text-transparent bg-clip-text">
              Search Message by ID
            </span>
          </h2>
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="number"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="✨ Enter message ID..."
              className="flex-1 px-6 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-full focus:ring-4 focus:ring-green-400/50 focus:border-green-300 text-white placeholder-white/50 font-medium transition-all duration-300"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-green-400 to-cyan-400 text-white font-bold rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 hover:shadow-green-400/50 relative overflow-hidden group"
            >
              <span className="relative z-10">🔎 Search</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            {searchedMessage && (
              <button
                type="button"
                onClick={clearSearch}
                className="px-8 py-3 bg-gradient-to-r from-gray-500 to-gray-700 text-white font-bold rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 hover:shadow-gray-500/50"
              >
                ❌ Clear
              </button>
            )}
          </form>

          {/* Display searched message with glow effect */}
          {searchedMessage && (
            <div className="mt-6 p-4 bg-gradient-to-r from-green-400/20 to-cyan-400/20 rounded-2xl backdrop-blur-sm border border-green-400/30 animate-pulse-slow">
              <h3 className="text-lg font-bold mb-3 text-white flex items-center gap-2">
                <span>✅</span>
                <span className="bg-gradient-to-r from-green-300 to-cyan-300 text-transparent bg-clip-text">
                  Search Result:
                </span>
              </h3>
              <MessageCard
                message={searchedMessage}
                onDelete={handleDelete}
              />
            </div>
          )}
        </div>

        {/* Messages List with glassmorphism */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 animate-fadeInUp animation-delay-400">
          <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
            <span className="animate-pulse">💬</span>
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 text-transparent bg-clip-text">
              All Messages
            </span>
            <span className="ml-2 px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-sm font-bold animate-bounce">
              {messages.length}
            </span>
          </h2>
          
          {loading ? (
            <Loading />
          ) : messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 animate-bounce">💭</div>
              <p className="text-2xl font-bold text-white mb-2">No messages yet!</p>
              <p className="text-white/70 text-lg">Create your first message above and watch the magic happen! ✨</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div 
                  key={message.id} 
                  className="animate-slideInLeft"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <MessageCard
                    message={message}
                    onDelete={handleDelete}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with gradient text */}
        <footer className="mt-16 text-center relative z-10">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 animate-fadeInUp animation-delay-600">
            <p className="text-white font-bold text-lg mb-2">
              ⚡ Powered by Modern Tech Stack ⚡
            </p>
            <p className="text-white/80">
              React • TypeScript • Tailwind CSS v3 • Node.js • Express • PostgreSQL (Neon)
            </p>
            <p className="mt-4">
              <span className="text-white/70">Backend API: </span>
              <a 
                href="https://backend-morphvm-a2pzzf0x.http.cloud.morph.so/api/health" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-cyan-300 to-blue-300 text-transparent bg-clip-text hover:from-cyan-200 hover:to-blue-200 font-bold transition-all duration-300"
              >
                https://backend-morphvm-a2pzzf0x.http.cloud.morph.so
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
