import React from 'react';

interface CardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-white dark:bg-dark-surface p-6 rounded-lg shadow-md flex items-center justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div>
        <p className="text-sm font-medium text-medium-gray dark:text-dark-text-secondary uppercase">{title}</p>
        <p className="text-2xl font-bold text-dark-gray dark:text-dark-text">{value}</p>
      </div>
      <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full">
        {icon}
      </div>
    </div>
  );
};

export default Card;