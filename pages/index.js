// pages/index.js - Complete styled version
import React, { useState, useEffect } from 'react';
import { Search, Cog, User } from 'lucide-react';

// CourseCard Component with proper styling
const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 mb-4 shadow-sm">
      <h3 className="text-blue-600 font-bold text-lg mb-2">{course.courseNumber}</h3>
      <h4 className="text-gray-900 font-medium text-base mb-2">{course.courseName}</h4>
      <p className="text-gray-600 text-sm mb-3 leading-relaxed">{course.description}</p>
      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
        {course.creditHours} Credit Hours
      </span>
    </div>
  );
};

// Navbar with proper styling
const Navbar = ({ onHomeClick }) => {
  return (
    <div className="bg-white border-b border-purple-500 border-b-4 px-6 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Cog className="w-6 h-6 text-gray-700 hover:text-blue-600 cursor-pointer" />
        </div>
        <div className="text-center">
          <h1 
            onClick={onHomeClick}
            className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-blue-600 border-2 border-dashed border-gray-400 px-4 py-2"
          >
            DevGPA
          </h1>
        </div>
        <div className="flex items-center space-x-2">
          <User className="w-6 h-6 text-gray-700 hover:text-blue-600 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <div className="bg-blue-100 py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          Maxing our <span className="font-black">GPA</span>,
        </h2>
        <h3 className="text-4xl font-bold text-gray-900">
          One <span className="font-black">Class</span> at a Time
        </h3>
      </div>
    </div>
  );
};

// Search Section
const SearchSection = ({ searchTerm, setSearchTerm, onSearch }) => {
  return (
    <div className="py-8 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onSearch()}
            placeholder="Search for courses, CS, CSE, Computer Science"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={onSearch}
            className="px-6 py-3 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [courses, setCourses] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Mock data
  const mockAPIData = [
    {
      course_number: "CS 1200",
      course_name: "Introduction to Computer Science and Software Engineering",
      description: "Overview of computer science and software engineering concepts.",
      credit_hours: "2"
    },
    {
      course_number: "CS 1337",
      course_name: "Computer Science I",
      description: "Introduction to programming with an emphasis on systematic problem solving.",
      credit_hours: "3"
    },
    {
      course_number: "CS 2336",
      course_name: "Computer Science II",
      description: "Further development of programming techniques and introduction to data structures.",
      credit_hours: "3"
    }
  ];

  const handleHomeClick = () => {
    setSearchTerm('');
    setCourses([]);
    setHasSearched(false);
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      const filteredData = mockAPIData.filter(course => 
        course.course_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        searchTerm.toLowerCase().includes('computer') ||
        searchTerm.toLowerCase().includes('cs')
      );

      const mappedCourses = filteredData.map(course => ({
        courseNumber: course.course_number,
        courseName: course.course_name,
        description: course.description,
        creditHours: course.credit_hours
      }));

      setCourses(mappedCourses);
      setHasSearched(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onHomeClick={handleHomeClick} />
      <HeroSection />
      <SearchSection 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={handleSearch}
      />
      
      <div className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          {!hasSearched ? (
            <div>
              <h2 className="text-xl font-semibold mb-6 text-center text-gray-700">
                Sample Course Cards
              </h2>
              <div className="grid gap-4">
                <CourseCard 
                  course={{
                    courseNumber: "CS 1200",
                    courseName: "Introduction to Computer Science and Software Engineering",
                    description: "Overview of computer science and software engineering concepts.",
                    creditHours: "2"
                  }}
                />
                <CourseCard 
                  course={{
                    courseNumber: "CS 1200",
                    courseName: "Introduction to Computer Science and Software Engineering",
                    description: "Overview of computer science and software engineering concepts.",
                    creditHours: "2"
                  }}
                />
                <CourseCard 
                  course={{
                    courseNumber: "CS 1200",
                    courseName: "Introduction to Computer Science and Software Engineering",
                    description: "Overview of computer science and software engineering concepts.",
                    creditHours: "2"
                  }}
                />
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-800">
                Results for "{searchTerm}" ({courses.length} found)
              </h2>
              {courses.length > 0 ? (
                <div className="grid gap-4">
                  {courses.map((course, index) => (
                    <CourseCard key={index} course={course} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                  <p className="text-gray-600 mb-2">No courses found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}