import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Calendar, Clock, User, Plus, FileText } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useChat } from '../contexts/ChatContext';
import { ChatSession, Prescription } from '../types';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { allSessions, startNewSession, loadSession } = useChat();
  const [activeTab, setActiveTab] = useState<'chats' | 'prescriptions'>('chats');

  // Get all prescriptions from chat sessions
  const allPrescriptions = allSessions
    .filter(session => session.prescription)
    .map(session => session.prescription) as Prescription[];

  useEffect(() => {
    document.title = 'Dashboard - MediChat';
  }, []);

  const handleStartNewChat = () => {
    startNewSession();
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getLastMessage = (session: ChatSession) => {
    if (session.messages.length === 0) return 'No messages';
    const lastMessage = session.messages[session.messages.length - 1];
    return lastMessage.text.length > 70 
      ? lastMessage.text.substring(0, 70) + '...' 
      : lastMessage.text;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                {user?.name}'s Health Dashboard
              </h1>
              <p className="text-gray-600">
                Manage your health consultations, view chat history, and access your prescriptions.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link
                to="/chat"
                onClick={handleStartNewChat}
                className="inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
              >
                <Plus className="mr-2 h-5 w-5" />
                New Consultation
              </Link>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('chats')}
                className={`mr-6 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'chats'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Chat History
                </div>
              </button>
              <button
                onClick={() => setActiveTab('prescriptions')}
                className={`mr-6 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'prescriptions'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center">
                  <FileText className="mr-2 h-5 w-5" />
                  Prescriptions
                </div>
              </button>
            </nav>
          </div>
        </div>

        {activeTab === 'chats' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="divide-y divide-gray-200">
              {allSessions.length > 0 ? (
                allSessions.map((session) => (
                  <Link
                    key={session.id}
                    to="/chat"
                    onClick={() => loadSession(session.id)}
                    className="block hover:bg-gray-50 transition"
                  >
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center">
                          <div className="bg-blue-100 rounded-full p-2">
                            <MessageSquare className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">
                              Consultation {formatDate(session.createdAt)}
                            </p>
                            <p className="text-sm text-gray-500">
                              {session.messages.length} messages
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="mr-1 h-4 w-4" />
                            {formatTime(session.updatedAt)}
                          </div>
                          {session.prescription && (
                            <span className="mt-1 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                              Prescription Available
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                        {getLastMessage(session)}
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="p-6 text-center">
                  <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No chat history</h3>
                  <p className="mt-1 text-sm text-gray-500">Get started by creating a new consultation.</p>
                  <div className="mt-6">
                    <Link
                      to="/chat"
                      onClick={handleStartNewChat}
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                    >
                      <Plus className="-ml-1 mr-2 h-5 w-5" />
                      New Consultation
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {allPrescriptions.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {allPrescriptions.map((prescription) => (
                  <div key={prescription.id} className="p-4 hover:bg-gray-50 transition">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center">
                        <div className="bg-green-100 rounded-full p-2">
                          <FileText className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">
                            Prescription for {prescription.symptoms.join(', ')}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatDate(prescription.createdAt)}
                          </p>
                        </div>
                      </div>
                      <button className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none">
                        Download PDF
                      </button>
                    </div>
                    <div className="mt-2">
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Possible Conditions</h4>
                      <div className="flex flex-wrap gap-1">
                        {prescription.possibleConditions.map((condition, index) => (
                          <span 
                            key={index} 
                            className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full"
                          >
                            {condition}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-2">
                      <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Medications</h4>
                      <div className="flex flex-wrap gap-1">
                        {prescription.medicines.map((medicine, index) => (
                          <span 
                            key={index} 
                            className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full"
                          >
                            {medicine.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No prescriptions yet</h3>
                <p className="mt-1 text-sm text-gray-500">Your prescriptions will appear here after consultations.</p>
                <div className="mt-6">
                  <Link
                    to="/chat"
                    onClick={handleStartNewChat}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                  >
                    <Plus className="-ml-1 mr-2 h-5 w-5" />
                    Start a Consultation
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;