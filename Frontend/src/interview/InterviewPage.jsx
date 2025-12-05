import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuilding,
  faUser,
  faPaperPlane,
  faHome,
  faArrowLeft,
  faSpinner
} from '@fortawesome/free-solid-svg-icons';
import { generateInterviewResponse } from '../resume/services/geminiService';

function InterviewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Get data from navigation state
  const {
    company,
    candidateName,
    jobDescription,
    resumeSummary,
    roundType
  } = location.state || {};

  // Redirect if no state data
  useEffect(() => {
    if (!company || !candidateName || !jobDescription || !resumeSummary) {
      navigate('/interview');
    }
  }, [company, candidateName, jobDescription, resumeSummary, navigate]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Start interview on mount
  useEffect(() => {
    const startInterview = async () => {
      if (!company) return;

      setIsLoading(true);
      try {
        const response = await generateInterviewResponse([], {
          company,
          candidateName,
          jobDescription,
          resumeSummary,
          roundType
        });

        setMessages([{
          id: 1,
          role: 'assistant',
          content: response,
          timestamp: new Date()
        }]);
      } catch (error) {
        console.error('Error starting interview:', error);
        setMessages([{
          id: 1,
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date()
        }]);
      }
      setIsLoading(false);
    };

    startInterview();
  }, [company, candidateName, jobDescription, resumeSummary, roundType]);

  const handleSendMessage = async () => {
    if (!currentMessage.trim() || isLoading) return;

    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: currentMessage.trim(),
      timestamp: new Date()
    };

    // Add user message
    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsLoading(true);

    try {
      // Prepare chat history for API
      const chatHistory = messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        content: msg.content
      }));
      chatHistory.push({
        role: 'user',
        content: userMessage.content
      });

      const response = await generateInterviewResponse(chatHistory, {
        company,
        candidateName,
        jobDescription,
        resumeSummary,
        roundType
      });

      const assistantMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your response. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }

    setIsLoading(false);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!company) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading interview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/interview"
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Back to Setup"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-gray-600" />
              </Link>
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faBuilding} className="text-blue-500" />
                <span className="text-lg font-semibold text-gray-800">
                  Interviewing at {company}
                </span>
              </div>
            </div>
            <Link
              to="/"
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title="Go to Home"
            >
              <FontAwesomeIcon icon={faHome} className="text-gray-600" />
            </Link>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            Round: {roundType} • Candidate: {candidateName}
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="flex flex-col h-[calc(100vh-120px)] max-w-6xl mx-auto px-4">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-800 border border-gray-200'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {message.role === 'assistant' && (
                    <FontAwesomeIcon icon={faBuilding} className="text-blue-500 mt-1 flex-shrink-0" />
                  )}
                  {message.role === 'user' && (
                    <FontAwesomeIcon icon={faUser} className="text-white mt-1 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                    <p className={`text-xs mt-2 ${
                      message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 border border-gray-200 rounded-2xl px-4 py-3">
                <div className="flex items-center space-x-3">
                  <FontAwesomeIcon icon={faBuilding} className="text-blue-500" />
                  <div className="flex items-center space-x-2">
                    <FontAwesomeIcon icon={faSpinner} className="animate-spin text-gray-500" />
                    <span className="text-sm text-gray-600">Thinking...</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white p-4">
          <div className="flex space-x-4">
            <div className="flex-1">
              <textarea
                ref={inputRef}
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your response here..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows="2"
                disabled={isLoading}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!currentMessage.trim() || isLoading}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center space-x-2"
            >
              <span>Send</span>
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewPage;
