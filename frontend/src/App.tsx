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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">🌍 Hello World App</h1>
              <p className="text-gray-600 mt-1">Full-stack message board with React & Node.js</p>
            </div>
            {healthStatus && (
              <div className="text-right">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-sm text-gray-600">
                    Server: {healthStatus.status} | DB: {healthStatus.database}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Alert Messages */}
        {alert && (
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        )}

        {/* Create Message Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">📝 Create New Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message here..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
                disabled={submitting}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {submitting ? 'Creating...' : 'Create Message'}
            </button>
          </form>
        </div>

        {/* Search Message Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">🔍 Search Message by ID</h2>
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="number"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter message ID..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Search
            </button>
            {searchedMessage && (
              <button
                type="button"
                onClick={clearSearch}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Clear
              </button>
            )}
          </form>

          {/* Display searched message */}
          {searchedMessage && (
            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-2 text-gray-700">Search Result:</h3>
              <MessageCard
                message={searchedMessage}
                onDelete={handleDelete}
              />
            </div>
          )}
        </div>

        {/* Messages List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            💬 All Messages ({messages.length})
          </h2>
          
          {loading ? (
            <Loading />
          ) : messages.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg">No messages yet.</p>
              <p className="mt-2">Create your first message above!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageCard
                  key={message.id}
                  message={message}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600">
          <p>Built with React, TypeScript, Tailwind CSS, Node.js, Express, and PostgreSQL (Neon)</p>
          <p className="mt-2">
            Backend API: <a 
              href="https://backend-morphvm-a2pzzf0x.http.cloud.morph.so/api/health" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              https://backend-morphvm-a2pzzf0x.http.cloud.morph.so
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
