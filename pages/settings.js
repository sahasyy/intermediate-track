//pages/settings.js- really simple Settings page (boilerplate)
import React, { useState } from 'react';
import { Cog, ArrowLeft, Bell, Moon, Globe } from 'lucide-react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const goBackToHome = () => {
    //in the real Next.js app, this would be router.push('/')
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/*a simple navbar */}
      <div className="bg-white border-b border-purple-500 border-b-4 px-6 py-4">
        <div className="flex justify-between items-center">
          <button 
            onClick={goBackToHome}
            className="flex items-center text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </button>
          <h1 className="text-xl font-bold text-gray-900">Settings</h1>
          <div></div>
        </div>
      </div>

      {/*the settings content - random boilerplate*/}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-md mx-auto bg-white rounded-lg border border-gray-200 p-8">
          <div className="text-center mb-8">
            <Cog className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">App Settings</h2>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
              <p className="text-sm text-yellow-700">Current URL:</p>
              <p className="font-mono text-blue-600">/settings</p>
            </div>
          </div>
          
          {/* Settings options - random boilerplate */}
          <div className="space-y-6">
            
            {/* Notifications toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <Bell className="w-5 h-5 text-gray-600 mr-3" />
                <span className="text-gray-700">Notifications</span>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  notifications ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Dark mode toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <Moon className="w-5 h-5 text-gray-600 mr-3" />
                <span className="text-gray-700">Dark Mode</span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  darkMode ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                    darkMode ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Language selector */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-3">
                <Globe className="w-5 h-5 text-gray-600 mr-3" />
                <span className="text-gray-700">Language</span>
              </div>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option>English</option>
                <option>Spanish</option>
                <option>Hindi</option>
              </select>
            </div>
            
          </div>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700 text-center">
              this is just somerandom boilerplate content to show how next.js page routing works
            </p>
          </div>
          
          <button 
            onClick={goBackToHome}
            className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Return to Main Page
          </button>
        </div>
      </div>
    </div>
  );
}