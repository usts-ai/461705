import React from 'react';
import { motion } from 'framer-motion';

interface CategoryButtonProps {
  name: string;
  isActive?: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ name, isActive = false, onClick, icon }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-4 py-2 rounded-full flex items-center justify-center transition-all duration-300 ${
        isActive 
          ? 'bg-[#007BFF] text-white shadow-md' 
          : 'bg-white text-gray-700 border border-gray-200 hover:border-[#007BFF] hover:text-[#007BFF]'
      }`}
    >
      {icon && <span className="mr-2">{icon}</span>}
      <span>{name}</span>
    </motion.button>
  );
};

export default CategoryButton;
