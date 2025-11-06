import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start">
            <div className="flex items-center">
              <Heart className="h-6 w-6 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">MediChat</span>
            </div>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-center md:text-right text-sm text-gray-500">
              &copy; {new Date().getFullYear()} MediChat. All rights reserved.
            </p>
            <p className="text-center md:text-right text-xs text-gray-400 mt-1">
              Medical disclaimer: The information provided by this chatbot is not intended to be a substitute for professional medical advice, diagnosis, or treatment.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 md:order-2">
              <a href="#" className="text-gray-400 hover:text-blue-600">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600">
                Contact Us
              </a>
            </div>
            <p className="mt-4 md:mt-0 text-sm text-gray-400 md:order-1">
              Always seek the advice of your physician with any questions about your medical condition.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;