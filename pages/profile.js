//pages/profile.js - really really simple profile page (boilerplate)
import React from 'react';
import { User, ArrowLeft } from 'lucide-react';

export default function ProfilePage() {
  const goBackToHome = () => {
    //in a real Next.js app, this would be router.push('/')
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/*a simle navbar */}
      <div className="bg-white border-b border-purple-500 border-b-4 px-6 py-4">
        <div className="flex justify-between items-center">
          <button 
            onClick={goBackToHome}
            className="flex items-center text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </button>
          <h1 className="text-xl font-bold text-gray-900">Profile</h1>
          <div></div>
        </div>
      </div>

      {/*profile content - random boilerplate to show how URL works */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-md mx-auto bg-white rounded-lg border border-gray-200 p-8 text-center">
          <User className="w-16 h-16 mx-auto text-gray-400 mb-6" />
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Student Profile</h2>
          
          <div className="space-y-4 text-left">
            <div className="border-b pb-2">
              <p className="text-sm text-gray-600">Current URL:</p>
              <p className="font-mono text-blue-600">/profile</p>
            </div>
            
            <div className="border-b pb-2">
              <p className="text-sm text-gray-600">Student ID:</p>
              <p className="text-gray-900">2024001234</p>
            </div>
            
            <div className="border-b pb-2">
              <p className="text-sm text-gray-600">Major:</p>
              <p className="text-gray-900">Computer Science</p>
            </div>
            
            <div className="border-b pb-2">
              <p className="text-sm text-gray-600">Year:</p>
              <p className="text-gray-900">Junior</p>
            </div>
            
            <div className="pb-2">
              <p className="text-sm text-gray-600">Current GPA:</p>
              <p className="text-xl font-bold text-blue-600">3.75</p>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              This is just random boilerplate content to demonstrate how Next.js page routing will work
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