import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageSquare, Shield, Calendar, ArrowRight, Pill } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Landing: React.FC = () => {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    document.title = 'MediChat - AI Healthcare Assistant';
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Your Personal AI Healthcare Assistant
              </h1>
              <p className="text-lg md:text-xl text-blue-100">
                Ask medical questions, get symptom analysis, and receive medicine recommendations with our advanced healthcare chatbot.
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
                <Link
                  to={isAuthenticated ? "/chat" : "/register"}
                  className="bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium shadow-md transition flex items-center justify-center"
                >
                  {isAuthenticated ? "Start Chatting" : "Get Started"} 
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to={isAuthenticated ? "/dashboard" : "/login"}
                  className="border border-white bg-transparent hover:bg-white/10 text-white px-6 py-3 rounded-lg font-medium transition flex items-center justify-center"
                >
                  {isAuthenticated ? "View Dashboard" : "Sign In"}
                </Link>
              </div>
            </div>
            <div className="relative mt-10 md:mt-0 md:order-2 animation-delay-500">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-teal-300 rounded-2xl blur opacity-75 animate-pulse"></div>
              <div className="relative bg-white p-6 rounded-2xl shadow-xl">
                <div className="chat-mockup space-y-3">
                  <div className="flex items-start">
                    <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 ml-2 max-w-[80%]">
                      <p className="text-sm text-gray-800">Hi there! How can I help you with your health concerns today?</p>
                    </div>
                  </div>
                  <div className="flex items-start justify-end">
                    <div className="bg-blue-600 rounded-lg rounded-tr-none p-3 mr-2 max-w-[80%]">
                      <p className="text-sm text-white">I've been having a headache and slight fever since yesterday.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-gray-100 rounded-lg rounded-tl-none p-3 ml-2 max-w-[80%]">
                      <p className="text-sm text-gray-800">I understand. Let me analyze your symptoms and suggest some potential remedies...</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="w-full overflow-hidden leading-none">
          <svg className="w-full h-12 md:h-16 lg:h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="#ffffff" opacity=".25"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" fill="#ffffff" opacity=".5"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="#ffffff"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Advanced Healthcare Features</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our AI assistant combines advanced medical knowledge with user-friendly features to provide you with reliable healthcare guidance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-blue-50 p-6 rounded-xl transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Chat Diagnosis</h3>
              <p className="text-gray-600">
                Describe your symptoms to our AI and receive instant analysis and possible conditions.
              </p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-xl transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Pill className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Medicine Recommendations</h3>
              <p className="text-gray-600">
                Get suggestions for over-the-counter medications based on your symptoms and conditions.
              </p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-xl transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure Health Records</h3>
              <p className="text-gray-600">
                Your medical data and chat history are securely stored with end-to-end encryption.
              </p>
            </div>
            
            <div className="bg-yellow-50 p-6 rounded-xl transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Health Tracking</h3>
              <p className="text-gray-600">
                Track your symptoms over time and receive personalized health insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How MediChat Works</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Get healthcare guidance in three simple steps
            </p>
          </div>
          
          <div className="relative">
            {/* Progress line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-blue-200 transform -translate-y-1/2"></div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="relative bg-white p-6 rounded-xl shadow-md z-10">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-4 mx-auto">
                  1
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">Describe Your Symptoms</h3>
                <p className="text-gray-600 text-center">
                  Chat with our AI and describe what you're feeling in natural language.
                </p>
              </div>
              
              <div className="relative bg-white p-6 rounded-xl shadow-md z-10">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-4 mx-auto">
                  2
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">AI Analysis</h3>
                <p className="text-gray-600 text-center">
                  Our medical AI analyzes your symptoms and compares them with its knowledge base.
                </p>
              </div>
              
              <div className="relative bg-white p-6 rounded-xl shadow-md z-10">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mb-4 mx-auto">
                  3
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">Get Recommendations</h3>
                <p className="text-gray-600 text-center">
                  Receive possible diagnoses, medication suggestions, and advice for next steps.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Link
              to={isAuthenticated ? "/chat" : "/register"}
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-md transition"
            >
              Try MediChat Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials or Trust Indicators */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted Healthcare Guidance</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our AI is built on reliable medical knowledge to assist you with your health concerns
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Medical Disclaimer</h3>
                <p className="text-gray-700 mb-4">
                  While our AI healthcare assistant provides valuable information based on your symptoms, it's important to understand its limitations:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>MediChat is not a replacement for professional medical advice, diagnosis, or treatment.</li>
                  <li>Always consult with a qualified healthcare professional for medical concerns.</li>
                  <li>If you're experiencing a medical emergency, call your local emergency services immediately.</li>
                  <li>Our symptom analysis and medication suggestions are for informational purposes only.</li>
                </ul>
              </div>
              
              <div className="md:w-1/2 bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <Heart className="h-8 w-8 text-red-500 mr-3" />
                  <h4 className="text-xl font-semibold text-gray-900">How We Can Help</h4>
                </div>
                <p className="text-gray-700 mb-4">
                  Our AI assistant can provide:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
                  <li>General information about common symptoms and conditions</li>
                  <li>Suggestions for over-the-counter medications for minor ailments</li>
                  <li>Basic first aid guidance for non-emergency situations</li>
                  <li>Health education and wellness recommendations</li>
                </ul>
                <Link
                  to={isAuthenticated ? "/chat" : "/register"}
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  Start a health consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to experience AI-powered healthcare?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join thousands of users who trust MediChat for initial healthcare guidance and personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to={isAuthenticated ? "/chat" : "/register"}
              className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-lg font-medium shadow-lg transition"
            >
              Get Started For Free
            </Link>
            <Link
              to="/login"
              className="border border-white bg-transparent hover:bg-white/10 text-white px-8 py-4 rounded-lg font-medium transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;