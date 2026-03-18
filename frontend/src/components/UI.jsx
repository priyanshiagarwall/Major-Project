import React from 'react';

const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-750 transition-colors duration-300 ${className}`}>
      {children}
    </div>
  );
};

const IconWrapper = ({ children }) => {
  return (
    <div className="flex justify-center mb-6">
      <div className="bg-green-400 bg-opacity-20 p-4 rounded-full">
        {children}
      </div>
    </div>
  );
};

const CardTitle = ({ children }) => {
  return (
    <h3 className="text-2xl font-bold mb-4">{children}</h3>
  );
};

const CardDescription = ({ children }) => {
  return (
    <p className="text-gray-300 mb-6">{children}</p>
  );
};

const Button = ({ children, onClick, className = '' }) => {
  return (
    <button 
      className={`bg-green-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors duration-300 flex items-center mx-auto ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

const ArrowIcon = () => {
  return (
    <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
};

export {
  Card,
  IconWrapper,
  CardTitle,
  CardDescription,
  Button,
  ArrowIcon,
};
